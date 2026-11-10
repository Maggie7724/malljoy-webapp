"""数据边界测试，仅本地内存和临时目录，不访问网站。"""
import copy
from datetime import datetime, timezone
import json
from pathlib import Path
import tempfile
import subprocess
import sys
import unittest

from data_pipeline import ROOT, MODEL, event_state, normalize_catalog, permission_granted, validate_catalog

SOURCES = json.loads((ROOT / "data/source-policies.json").read_text(encoding="utf-8"))["sources"]
SEEDS = json.loads((ROOT / "data/processed/manual-candidates-2026-11-10-01.json").read_text(encoding="utf-8"))


def mock_record(kind="Event", rid="test-event"):
    result = {"kind": kind, "id": rid, "name": "测试夹具（非产品记录）", "category": "test", "floor": None,
              "sourceId": None, "sourceUrl": None, "sourceType": "mock", "collectedAt": "2026-11-10", "verifiedAt": None,
              "verificationStatus": "mock", "isMock": True, "reviewedBy": None, "claims": [], "notes": "仅测试，不导出"}
    result.update({key: None for key in MODEL[kind]})
    return result


def envelope(*records):
    return {"schemaVersion": 1, "records": list(records)}


class PipelineTests(unittest.TestCase):
    def test_cli_refuses_overwrite(self):
        source = ROOT / "data/raw/manual-candidates-2026-11-10-01.json"
        output = ROOT / "data/processed/manual-candidates-2026-11-10-01.json"
        before = output.read_bytes()
        result = subprocess.run([sys.executable, "-B", str(ROOT / "scripts/data_pipeline.py"), "--input", str(source), "--output", str(output)], capture_output=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(output.read_bytes(), before)

    def test_authorized_review_path_fixture_only(self):
        row = copy.deepcopy(SEEDS["records"][0])
        row.update(sourceType="mall_official", verificationStatus="verified", verifiedAt="2026-11-10", reviewedBy="fixture-only-not-real-approval", claims=[])
        policies = copy.deepcopy(SOURCES)
        policy = next(item for item in policies if item["id"] == row["sourceId"])
        policy.update(publicationAllowed=True, reuse_permission_status="granted", terms_status="allowed", authorizationEvidence="TEST-FIXTURE-ONLY")
        validate_catalog(envelope(row), policies, "reviewed")
        policy["authorizationEvidence"] = None
        with self.assertRaises(ValueError): validate_catalog(envelope(row), policies, "reviewed")

    def test_actual_pending_batch(self):
        validate_catalog(SEEDS, SOURCES)
        self.assertEqual(len(SEEDS["records"]), 3)
        self.assertTrue(all(row["verificationStatus"] == "pending" for row in SEEDS["records"]))

    def test_empty_reviewed_is_valid(self):
        validate_catalog(envelope(), SOURCES, "reviewed")

    def test_all_eight_models(self):
        for kind in MODEL:
            if kind == "RouteEdge":
                continue
            validate_catalog(envelope(mock_record(kind, "test-" + kind.lower())), SOURCES)
        self.assertEqual(len(MODEL), 8)

    def test_duplicate_id_rejected(self):
        with self.assertRaises(ValueError):
            validate_catalog(envelope(SEEDS["records"][0], SEEDS["records"][0]), SOURCES)

    def test_identical_duplicates_removed(self):
        data, warnings = normalize_catalog(envelope(SEEDS["records"][0], SEEDS["records"][0]))
        self.assertEqual(len(data["records"]), 1)
        self.assertEqual(len(warnings), 1)

    def test_conflicting_duplicate_not_silently_merged(self):
        other = copy.deepcopy(SEEDS["records"][0]); other["name"] = "冲突"
        with self.assertRaises(ValueError):
            normalize_catalog(envelope(SEEDS["records"][0], other))

    def test_normalization(self):
        row = copy.deepcopy(SEEDS["records"][2]); row["name"] = "  ＵＮＩＱＬＯ   示例  "; row["floor"] = " b1f "
        data, _ = normalize_catalog(envelope(row))
        self.assertEqual(data["records"][0]["name"], "UNIQLO 示例")
        self.assertEqual(data["records"][0]["floor"], "B1F")

    def test_missing_field_rejected(self):
        row = copy.deepcopy(SEEDS["records"][0]); del row["verifiedAt"]
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_unregistered_url_rejected(self):
        row = copy.deepcopy(SEEDS["records"][0]); row["sourceUrl"] = "https://example.invalid/"
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_pending_not_publishable(self):
        with self.assertRaises(ValueError): validate_catalog(SEEDS, SOURCES, "reviewed")

    def test_current_sources_not_granted(self):
        self.assertTrue(all(not permission_granted(row, SOURCES) for row in SEEDS["records"]))

    def test_mock_flag_cannot_be_disguised(self):
        row = mock_record(); row["isMock"] = False
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_coordinates_unknown_remain_null(self):
        self.assertTrue(all(row.get("coordinates") is None for row in SEEDS["records"]))
        self.assertTrue(all(row["floor"] is None for row in SEEDS["records"]))

    def test_invalid_coordinates_rejected(self):
        row = mock_record(); row["coordinates"] = {"x": float("nan"), "y": 0, "system": "unknown"}
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_invalid_date_rejected(self):
        row = mock_record(); row["startsAt"] = "2026-02-30T10:00:00+08:00"
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_time_requires_timezone(self):
        row = mock_record(); row["startsAt"] = "2026-11-10T10:00:00"
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_event_end_after_start(self):
        row = mock_record(); row["startsAt"] = "2026-11-10T10:00:00+08:00"; row["endsAt"] = "2026-11-09T10:00:00+08:00"
        with self.assertRaises(ValueError): validate_catalog(envelope(row), SOURCES)

    def test_expired_event_never_ongoing(self):
        row = mock_record(); row.update(isMock=False, verificationStatus="verified", startsAt="2026-11-01T00:00:00Z", endsAt="2026-11-02T00:00:00Z")
        self.assertEqual(event_state(row, datetime(2026, 11, 10, tzinfo=timezone.utc)), "expired")
        self.assertEqual(event_state(row, datetime(2026, 11, 2, tzinfo=timezone.utc)), "expired")

    def test_unknown_event_never_ongoing(self):
        row = mock_record(); row.update(isMock=False, verificationStatus="verified")
        self.assertEqual(event_state(row, datetime.now(timezone.utc)), "unknown")

    def test_mock_and_history_are_not_active(self):
        row = mock_record()
        self.assertEqual(event_state(row, datetime.now(timezone.utc)), "demo")
        row.update(isMock=False, verificationStatus="historical")
        self.assertEqual(event_state(row, datetime.now(timezone.utc)), "historical")

    def test_graph_cannot_invent_coordinates(self):
        a, b, edge = mock_record("RouteNode", "node-a"), mock_record("RouteNode", "node-b"), mock_record("RouteEdge", "edge-a-b")
        edge.update(fromNodeId="node-a", toNodeId="node-b")
        with self.assertRaises(ValueError): validate_catalog(envelope(a, b, edge), SOURCES)
        a["coordinates"] = b["coordinates"] = {"x": 1, "y": 2, "system": "test-fixture"}
        validate_catalog(envelope(a, b, edge), SOURCES)

    def test_missing_graph_endpoint_rejected(self):
        edge = mock_record("RouteEdge", "edge-a-b"); edge.update(fromNodeId="node-a", toNodeId="node-b")
        with self.assertRaises(ValueError): validate_catalog(envelope(edge), SOURCES)


if __name__ == "__main__":
    unittest.main(verbosity=2)
