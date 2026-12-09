import io
import json
import unittest
import urllib.error
from scripts.interaction_sensor import collect

class FakeResponse:
    def __init__(self, payload):
        self.body = io.BytesIO(json.dumps(payload).encode())
    def __enter__(self): return self
    def __exit__(self, *args): return False
    def read(self, *args): return self.body.read(*args)

class SensorTests(unittest.TestCase):
    def test_snapshot(self):
        def opener(request, timeout):
            if request.full_url.endswith("/repos/example/repo"):
                return FakeResponse({"stargazers_count": 2, "forks_count": 1, "open_issues_count": 0})
            return FakeResponse([])
        r = collect("example/repo", "fixture", opener)
        self.assertEqual(r["failures"], [])
        self.assertEqual(r["evidence"]["repository"]["stargazers_count"], 2)
    def test_http_error_is_not_zero_activity(self):
        def opener(request, timeout):
            raise urllib.error.HTTPError(request.full_url, 403, "Forbidden", {}, None)
        r = collect("example/repo", "fixture", opener)
        self.assertEqual(len(r["failures"]), 3)
        self.assertEqual(r["evidence"], {})
        self.assertEqual(r["steward_queue"]["status"], "INCOMPLETE")
    def test_aggregate_stars_without_stargazer_endpoint(self):
        requested = []
        def opener(request, timeout):
            requested.append(request.full_url)
            if request.full_url.endswith("/repos/example/repo"):
                return FakeResponse({"stargazers_count": 7, "forks_count": 0, "open_issues_count": 0})
            return FakeResponse([])
        r = collect("example/repo", "fixture", opener)
        self.assertEqual(r["evidence"]["repository"]["stargazers_count"], 7)
        self.assertFalse(any("/stargazers" in url for url in requested))
        self.assertEqual(r["failures"], [])

    def test_steward_queue_routes_metadata_without_claiming_assessment(self):
        def opener(request, timeout):
            if request.full_url.endswith("/repos/example/repo"):
                return FakeResponse({"stargazers_count": 0})
            if "/issues?" in request.full_url:
                return FakeResponse([
                    {"number": 1, "state": "open", "html_url": "https://github.com/example/repo/issues/1",
                     "updated_at": "2026-12-09T00:00:00Z", "labels": [{"name": "YELLOW"}]},
                    {"number": 2, "state": "open", "pull_request": {},
                     "html_url": "https://github.com/example/repo/pull/2",
                     "updated_at": "2026-12-09T00:00:00Z", "labels": []},
                    {"number": 3, "state": "closed", "labels": []}
                ])
            return FakeResponse([])
        r = collect("example/repo", "fixture", opener)
        queue = r["steward_queue"]
        self.assertEqual(queue["status"], "PARTIAL_SNAPSHOT")
        self.assertEqual(queue["visible_open"], 2)
        self.assertEqual([x["routing_hint"] for x in queue["items"]], ["intake", "review"])
        self.assertEqual(queue["items"][0]["labels"], ["YELLOW"])
        self.assertEqual(r["failures"], [])

    def test_missing_token_rejected(self):
        with self.assertRaises(ValueError):
            collect("example/repo", "")
    def test_invalid_repo_rejected(self):
        with self.assertRaises(ValueError):
            collect("../bad", "fixture")

if __name__ == "__main__":
    unittest.main()
