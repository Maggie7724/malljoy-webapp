"""离线人工数据导入：标准库即可运行；不包含 HTTP、爬虫或内部 API。"""
from __future__ import annotations

import argparse
import copy
from datetime import date, datetime, timezone
import json
import math
from pathlib import Path
import re
import unicodedata
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
MODEL = json.loads((ROOT / "data/schema/record-fields.json").read_text(encoding="utf-8-sig"))["fieldsByKind"]
DEFAULT_SOURCES = ROOT / "data/source-policies.json"
BASE = {"kind", "id", "name", "category", "floor", "sourceId", "sourceUrl", "sourceType", "collectedAt", "verifiedAt", "verificationStatus", "isMock", "reviewedBy", "claims", "notes"}
STATUSES = {"verified", "pending", "mock", "historical"}
SOURCE_TYPES = {"mall_official", "brand_official", "user_provided", "mock"}


def require(condition: bool, message: str) -> None:
    if not condition:
        raise ValueError(message)


def text(value: object) -> bool:
    return isinstance(value, str) and bool(value.strip())


def finite(value: object) -> bool:
    return type(value) in (int, float) and math.isfinite(value)


def parse_date(value: object, timestamp: bool = False) -> date | datetime:
    require(isinstance(value, str), "日期必须是字符串")
    if not timestamp and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return date.fromisoformat(value)
    require(bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})", value)), "时间必须使用 ISO 8601，含秒及显式时区")
    result = datetime.fromisoformat(value.replace("Z", "+00:00"))
    require(result.tzinfo is not None, "时间缺少时区")
    return result


def field_valid(value: object, spec: str) -> bool:
    if spec == "string":
        return text(value)
    if value is None:
        return True
    if spec == "nullableString":
        return text(value)
    if spec == "nullableNumber":
        return finite(value)
    if spec == "nullableNonnegativeNumber":
        return finite(value) and value >= 0
    if spec == "nullableBoolean":
        return type(value) is bool
    if spec == "nullableTimestamp":
        parse_date(value, timestamp=True)
        return True
    if spec == "coordinates":
        return isinstance(value, dict) and set(value) == {"x", "y", "system"} and finite(value["x"]) and finite(value["y"]) and text(value["system"])
    return False


def permission_granted(record: dict, sources: list[dict]) -> bool:
    policy = next((source for source in sources if source["id"] == record["sourceId"]), None)
    return bool(policy and policy["source_url"] == record["sourceUrl"] and policy["publicationAllowed"] is True
                and policy["reuse_permission_status"] == "granted" and policy["terms_status"] == "allowed" and text(policy["authorizationEvidence"]))


def validate_catalog(catalog: dict, sources: list[dict], stage: str = "processed") -> None:
    require(isinstance(catalog, dict) and set(catalog) == {"schemaVersion", "records"}, "目录必须只含 schemaVersion 和 records")
    require(type(catalog["schemaVersion"]) is int and catalog["schemaVersion"] == 1, "不支持的数据版本")
    require(isinstance(catalog["records"], list), "records 必须是数组")
    ids: set[str] = set()
    for record in catalog["records"]:
        require(isinstance(record, dict), "记录必须是对象")
        kind = record.get("kind")
        require(kind in MODEL, "未知 kind")
        require(set(record) == BASE | set(MODEL[kind]), f"{kind} 字段缺失或存在未定义字段")
        for key in ("id", "name", "category"):
            require(text(record[key]), f"{key} 不能为空")
        require(bool(re.fullmatch(r"[a-z0-9][a-z0-9-]*", record["id"])), "id 只允许小写字母、数字和连字符")
        require(record["id"] not in ids, f"重复 ID: {record['id']}")
        ids.add(record["id"])
        require(record["floor"] is None or text(record["floor"]), "floor 必须是字符串或 null")
        require(record["verificationStatus"] in STATUSES and record["sourceType"] in SOURCE_TYPES, "非法状态或来源类型")
        require(type(record["isMock"]) is bool, "isMock 必须是布尔值")
        require(record["isMock"] == (record["verificationStatus"] == "mock") == (record["sourceType"] == "mock"), "模拟标记不一致")
        require(isinstance(record["notes"], str), "notes 必须是字符串")
        parse_date(record["collectedAt"])
        require(isinstance(record["claims"], list), "claims 必须是数组")
        for claim in record["claims"]:
            require(isinstance(claim, dict) and set(claim) == {"field", "value"} and text(claim["field"]) and text(claim["value"]), "claim 格式错误")
        if record["isMock"]:
            require(record["sourceUrl"] is None and record["sourceId"] is None and record["verifiedAt"] is None and record["reviewedBy"] is None, "模拟数据不能伪装有官方来源或核验人")
        else:
            url = urlparse(record["sourceUrl"] or "")
            require(url.scheme == "https" and bool(url.hostname) and not url.username and not url.password, "非模拟数据必须有 HTTPS 来源链接")
            require(any(source["id"] == record["sourceId"] and source["source_url"] == record["sourceUrl"] for source in sources), "来源 ID 或 URL 未登记")
            if record["verificationStatus"] == "pending":
                require(record["verifiedAt"] is None and record["reviewedBy"] is None, "待核实数据不能填已核实日期或审核人")
            else:
                parse_date(record["verifiedAt"])
                require(text(record["reviewedBy"]) and record["sourceType"] in {"mall_official", "brand_official"}, "已核实／历史信息必须有审核人和官方来源")
        for key, spec in MODEL[kind].items():
            require(field_valid(record[key], spec), f"{record['id']}.{key} 格式错误")
        if kind == "Event" and record["startsAt"] is not None and record["endsAt"] is not None:
            require(parse_date(record["endsAt"], True) > parse_date(record["startsAt"], True), "活动结束时间必须晚于开始时间")
        if stage == "reviewed":
            require(not record["isMock"] and record["verificationStatus"] in {"verified", "historical"}, "reviewed 不接受模拟或待核实记录")
            require(not record["claims"] and permission_granted(record, sources), "未解决的声明或缺少再利用授权，禁止发布")
    nodes = {record["id"]: record for record in catalog["records"] if record["kind"] == "RouteNode"}
    for record in catalog["records"]:
        if record["kind"] == "RouteEdge":
            a, b = nodes.get(record["fromNodeId"]), nodes.get(record["toNodeId"])
            require(a is not None and b is not None and a["id"] != b["id"], "路线边必须引用本批次两个不同节点")
            require(a["coordinates"] is not None and b["coordinates"] is not None, "未知坐标禁止生成路线边")
            require(a["coordinates"]["system"] == b["coordinates"]["system"], "路线坐标系不一致")
            require(record["verificationStatus"] == a["verificationStatus"] == b["verificationStatus"], "路线边与节点核验状态不一致")


def normalize_catalog(catalog: dict) -> tuple[dict, list[str]]:
    result = copy.deepcopy(catalog)
    require(isinstance(result, dict) and isinstance(result.get("records"), list), "无效输入")
    seen: dict[str, dict] = {}
    records: list[dict] = []
    warnings: list[str] = []
    names: set[tuple] = set()
    for record in result["records"]:
        require(isinstance(record, dict), "记录必须是对象")
        for key in ("name", "category"):
            if isinstance(record.get(key), str):
                record[key] = " ".join(unicodedata.normalize("NFKC", record[key]).split())
        if isinstance(record.get("floor"), str):
            record["floor"] = unicodedata.normalize("NFKC", record["floor"]).strip().upper()
        rid = record.get("id")
        require(isinstance(rid, str), "缺少 id")
        if rid in seen:
            require(record == seen[rid], f"重复 ID 内容冲突: {rid}")
            warnings.append(f"移除完全相同的重复记录: {rid}")
            continue
        signature = (record.get("kind"), record.get("name"), record.get("floor"), record.get("unit"))
        if signature in names:
            warnings.append(f"同名疑似重复需人工检查，不自动合并: {rid}")
        names.add(signature)
        seen[rid] = record
        records.append(record)
    result["records"] = records
    return result, warnings


def event_state(record: dict, now: datetime) -> str:
    if record["isMock"]:
        return "demo"
    if record["verificationStatus"] == "historical":
        return "historical"
    if record["verificationStatus"] != "verified" or not record["startsAt"] or not record["endsAt"]:
        return "unknown"
    start, end = parse_date(record["startsAt"], True), parse_date(record["endsAt"], True)
    return "upcoming" if now < start else "expired" if now >= end else "ongoing"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--sources", type=Path, default=DEFAULT_SOURCES)
    parser.add_argument("--stage", choices=("processed", "reviewed"), default="processed")
    args = parser.parse_args()
    require(not args.output.exists(), "输出已存在，拒绝覆盖；请使用新批次文件名")
    source_path, output_path = args.input.resolve(), args.output.resolve()
    require(source_path.is_relative_to(ROOT / "data"), "输入必须位于项目 data 目录")
    require(output_path.is_relative_to(ROOT / "data" / args.stage), "输出目录必须与 stage 一致")
    catalog, warnings = normalize_catalog(json.loads(source_path.read_text(encoding="utf-8-sig")))
    sources = json.loads(args.sources.read_text(encoding="utf-8-sig"))["sources"]
    validate_catalog(catalog, sources, args.stage)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open("x", encoding="utf-8") as stream:
        json.dump(catalog, stream, ensure_ascii=False, indent=2, allow_nan=False)
        stream.write("\n")
    print(json.dumps({"status": "passed", "records": len(catalog["records"]), "stage": args.stage, "warnings": warnings, "networkRequests": 0}, ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError) as error:
        raise SystemExit(f"导入失败（未发布）：{error}")
