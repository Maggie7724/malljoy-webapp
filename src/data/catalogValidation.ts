import model from "../../data/schema/record-fields.json";
import type { Catalog, MallRecord, SourcePolicy } from "../types/mallData";

const fields = model.fieldsByKind as Record<string, Record<string, string>>;
const base = [
  "kind",
  "id",
  "name",
  "category",
  "floor",
  "sourceId",
  "sourceUrl",
  "sourceType",
  "collectedAt",
  "verifiedAt",
  "verificationStatus",
  "isMock",
  "reviewedBy",
  "claims",
  "notes",
];
const object = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;
const finite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);
function requireValue(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`数据校验失败：${message}`);
}
function dateValid(value: unknown, timestamp = false): value is string {
  if (typeof value !== "string") return false;
  const day = value.slice(0, 10);
  if (Number(day.slice(0, 4)) < 1) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(Date.parse(day)))
    return false;
  if (new Date(day).toISOString().slice(0, 10) !== day) return false;
  return (
    (!timestamp && value === day) ||
    (/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(
      value,
    ) &&
      Number.isFinite(Date.parse(value)))
  );
}
function fieldValid(value: unknown, spec: string): boolean {
  if (spec === "string") return text(value);
  if (value === null) return true;
  if (spec === "nullableString") return text(value);
  if (spec === "nullableNumber") return finite(value);
  if (spec === "nullableNonnegativeNumber") return finite(value) && value >= 0;
  if (spec === "nullableBoolean") return typeof value === "boolean";
  if (spec === "nullableTimestamp") return dateValid(value, true);
  return (
    spec === "coordinates" &&
    object(value) &&
    Object.keys(value).sort().join() === "system,x,y" &&
    finite(value.x) &&
    finite(value.y) &&
    text(value.system)
  );
}
export function hasPublicationPermission(
  record: MallRecord,
  sources: readonly SourcePolicy[],
): boolean {
  const policy = sources.find(
    (source) =>
      source.id === record.sourceId && source.source_url === record.sourceUrl,
  );
  return (
    !!policy &&
    policy.publicationAllowed === true &&
    policy.reuse_permission_status === "granted" &&
    policy.terms_status === "allowed" &&
    text(policy.authorizationEvidence)
  );
}

/** 浏览器同样 fail closed，不能仅靠 TypeScript 类型断言信任导入 JSON。 */
export function validateCatalog(
  value: unknown,
  sources: readonly SourcePolicy[],
  reviewedOnly = false,
): Catalog {
  requireValue(
    object(value) &&
      Object.keys(value).sort().join() === "records,schemaVersion" &&
      value.schemaVersion === 1 &&
      Array.isArray(value.records),
    "目录格式或版本无效",
  );
  const ids = new Set<string>();
  for (const item of value.records) {
    requireValue(
      object(item) && text(item.kind) && Object.hasOwn(fields, item.kind),
      "未知记录类型",
    );
    const expected = [...base, ...Object.keys(fields[item.kind])].sort().join();
    requireValue(
      Object.keys(item).sort().join() === expected,
      "字段缺失或未定义字段",
    );
    requireValue(
      text(item.id) &&
        /^[a-z0-9][a-z0-9-]*$/.test(item.id) &&
        !ids.has(item.id),
      "空 ID 或重复 ID",
    );
    ids.add(item.id);
    requireValue(
      text(item.name) &&
        text(item.category) &&
        (item.floor === null || text(item.floor)) &&
        typeof item.notes === "string",
      "名称／分类／楼层无效",
    );
    requireValue(
      ["verified", "pending", "mock", "historical"].includes(
        String(item.verificationStatus),
      ) &&
        ["mall_official", "brand_official", "user_provided", "mock"].includes(
          String(item.sourceType),
        ),
      "核验状态或来源无效",
    );
    requireValue(
      typeof item.isMock === "boolean" &&
        item.isMock === (item.verificationStatus === "mock") &&
        item.isMock === (item.sourceType === "mock"),
      "模拟标记不一致",
    );
    requireValue(dateValid(item.collectedAt), "收录日期无效");
    requireValue(
      Array.isArray(item.claims) &&
        item.claims.every(
          (claim) =>
            object(claim) &&
            Object.keys(claim).sort().join() === "field,value" &&
            text(claim.field) &&
            text(claim.value),
        ),
      "claims 无效",
    );
    if (item.isMock) {
      requireValue(
        item.sourceUrl === null &&
          item.sourceId === null &&
          item.verifiedAt === null &&
          item.reviewedBy === null,
        "模拟数据伪装为已核实",
      );
    } else {
      requireValue(text(item.sourceUrl), "真实或待核实记录必须有出处");
      const url = new URL(item.sourceUrl);
      requireValue(
        url.protocol === "https:" &&
          !url.username &&
          !url.password &&
          sources.some(
            (source) =>
              source.id === item.sourceId &&
              source.source_url === item.sourceUrl,
          ),
        "来源未登记或链接无效",
      );
      if (item.verificationStatus === "pending")
        requireValue(
          item.verifiedAt === null && item.reviewedBy === null,
          "待核实不能填写已核实日期",
        );
      else
        requireValue(
          dateValid(item.verifiedAt) &&
            text(item.reviewedBy) &&
            ["mall_official", "brand_official"].includes(
              String(item.sourceType),
            ),
          "缺少核验时间、审核人或官方来源",
        );
    }
    for (const [key, spec] of Object.entries(fields[item.kind]))
      requireValue(fieldValid(item[key], spec), `${item.id}.${key} 无效`);
    if (item.kind === "Event" && item.startsAt !== null && item.endsAt !== null)
      requireValue(
        Date.parse(String(item.endsAt)) > Date.parse(String(item.startsAt)),
        "活动时间顺序错误",
      );
    if (reviewedOnly) {
      requireValue(
        !item.isMock &&
          ["verified", "historical"].includes(
            String(item.verificationStatus),
          ) &&
          item.claims.length === 0,
        "待核实和模拟数据不得进入 reviewed",
      );
      requireValue(
        hasPublicationPermission(item as unknown as MallRecord, sources),
        "未获得再利用授权",
      );
    }
  }
  const records = value.records as MallRecord[];
  for (const edge of records.filter((item) => item.kind === "RouteEdge")) {
    const from = records.find(
      (item) => item.kind === "RouteNode" && item.id === edge.fromNodeId,
    );
    const to = records.find(
      (item) => item.kind === "RouteNode" && item.id === edge.toNodeId,
    );
    requireValue(
      from?.kind === "RouteNode" &&
        to?.kind === "RouteNode" &&
        from.id !== to.id &&
        from.coordinates !== null &&
        to.coordinates !== null &&
        from.coordinates.system === to.coordinates.system &&
        edge.verificationStatus === from.verificationStatus &&
        edge.verificationStatus === to.verificationStatus,
      "路线端点、坐标或核验状态错误",
    );
  }
  return value as unknown as Catalog;
}

export const statusLabels = {
  verified: "已核实",
  pending: "待核实",
  mock: "模拟数据",
  historical: "历史信息",
} as const;

export function getEventState(
  event: Extract<MallRecord, { kind: "Event" }>,
  now = new Date(),
): "demo" | "unknown" | "historical" | "upcoming" | "ongoing" | "expired" {
  if (event.isMock) return "demo";
  if (event.verificationStatus === "historical") return "historical";
  if (
    event.verificationStatus !== "verified" ||
    !event.startsAt ||
    !event.endsAt ||
    !Number.isFinite(now.getTime())
  )
    return "unknown";
  if (
    !dateValid(event.startsAt, true) ||
    !dateValid(event.endsAt, true) ||
    Date.parse(event.endsAt) <= Date.parse(event.startsAt)
  )
    return "unknown";
  return now.getTime() < Date.parse(event.startsAt)
    ? "upcoming"
    : now.getTime() >= Date.parse(event.endsAt)
      ? "expired"
      : "ongoing";
}
