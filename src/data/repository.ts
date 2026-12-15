import reviewedJson from "../../data/reviewed/catalog.json";
import sourcePolicies from "../../data/source-policies.json";
import {
  places as demoPlaces,
  facilities as demoFacilities,
  searchPlaces as searchDemoPlaces,
} from "./demo";
import {
  getEventState,
  hasPublicationPermission,
  validateCatalog,
} from "./catalogValidation";
import type {
  DataProvenance,
  Event,
  MallRecord,
  SourcePolicy,
} from "../types/mallData";

const sources: readonly SourcePolicy[] = sourcePolicies.sources;
const mockBase = (
  id: string,
  name: string,
  category: string,
): DataProvenance => ({
  id,
  name,
  category,
  floor: null,
  sourceId: null,
  sourceUrl: null,
  sourceType: "mock",
  collectedAt: "2026-11-10",
  verifiedAt: null,
  verificationStatus: "mock",
  isMock: true,
  reviewedBy: null,
  claims: [],
  notes: "本地模拟内容；收录日期为元数据整理日，不是商场事实采集日。",
});
// 活动从页面内文案集中到读取层，其虚构身份与原有内容保持不变。
const demoEvent: Event = {
  ...mockBase("demo-light-event", "灵感漫游 · 光影体验展", "体验"),
  kind: "Event",
  description: "示例主题：在光影与色彩之间，重新发现日常。",
  startsAt: null,
  endsAt: null,
  coordinates: null,
};
const mocks: MallRecord[] = [
  ...demoPlaces.map((place) => ({
    ...mockBase(place.id, place.name, place.category),
    kind: "Store" as const,
    unit: null,
    openingHours: null,
    coordinates: null,
  })),
  ...demoFacilities.map((facility) => ({
    ...mockBase(facility.id, facility.name, "便民设施"),
    kind: "Facility" as const,
    description: facility.description,
    coordinates: null,
  })),
  demoEvent,
];
validateCatalog({ schemaVersion: 1, records: mocks }, sources);

// 审核文件损坏或有人手工绕过导入脚本时，安全回退到模拟数据，不让页面崩溃。
const reviewed = (() => {
  try {
    return validateCatalog(reviewedJson, sources, true).records;
  } catch {
    return [];
  }
})();

/** 所有页面的数据入口；raw / processed 从不导入游客页面。 */
export const mallRepository = {
  getReviewedRecords(): readonly MallRecord[] {
    return structuredClone(reviewed);
  },
  getMockRecords(): readonly MallRecord[] {
    return structuredClone(mocks);
  },
  getPublishedRecords(): readonly MallRecord[] {
    return structuredClone(
      reviewed.filter((record) => hasPublicationPermission(record, sources)),
    );
  },
  getPublishedStores() {
    return this.getPublishedRecords().filter(
      (record) =>
        record.kind === "Store" && record.verificationStatus === "verified",
    );
  },
  getPublishedFacilities() {
    return this.getPublishedRecords().filter(
      (record) =>
        record.kind === "Facility" && record.verificationStatus === "verified",
    );
  },
  getPublishedEvents(now = new Date()) {
    return this.getPublishedRecords().filter(
      (record) =>
        record.kind === "Event" && getEventState(record, now) === "ongoing",
    );
  },
  getMapNodes() {
    return this.getPublishedRecords().filter(
      (record) =>
        record.kind === "RouteNode" &&
        record.verificationStatus === "verified" &&
        record.coordinates !== null &&
        record.floor !== null,
    );
  },
  getMapEdges() {
    const nodeIds = new Set(this.getMapNodes().map((node) => node.id));
    return this.getPublishedRecords().filter(
      (record) =>
        record.kind === "RouteEdge" &&
        record.verificationStatus === "verified" &&
        nodeIds.has(record.fromNodeId) &&
        nodeIds.has(record.toNodeId),
    );
  },
  // 保留旧 Place / Facility 接口。真实记录不会强行适配成 isDemo:true 的旧卡片。
  getPlaceCards() {
    return structuredClone(demoPlaces);
  },
  searchPlaceCards(query: string, category = "全部") {
    return structuredClone(searchDemoPlaces(query, category));
  },
  getFacilityCards() {
    return structuredClone(demoFacilities);
  },
  getEventPreviews() {
    return [structuredClone(demoEvent)];
  },
};
