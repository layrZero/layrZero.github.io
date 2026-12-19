"Run with an SDK environment. Optionally pass a local checkout or extracted wheel as argv[1]."
from pathlib import Path
import json
import re
import socket
import sys
from unittest.mock import patch

import httpx

if len(sys.argv) > 1:
    sys.path.insert(0, str(Path(sys.argv[1]).resolve()))
import layr0_imc

root = Path(__file__).resolve().parents[1]
docs = root / "docs/products/imc/api-documentation/v1"
load = lambda name: json.loads((root / "static" / name).read_text(encoding="utf8"))
routes = {(r["method"], r["path"]): r for r in load("imc-endpoint-contract.json")["public"]}
pages = load("imc-endpoint-pages.json")["pages"]
seen = set()
count = 0
response = httpx.Response(200, json={
    "status": "success", "mode": "analyze", "balance_type": "sandbox", "mode_version": 7,
    "contract_version": 2, "data": [{"symbol": "RELIANCE", "exchange": "NSE"}],
})
print(layr0_imc.__file__)
for file in sorted({p["page"] for p in pages}):
    text = (docs / file).read_text(encoding="utf8")
    for code in re.findall(r"```python\n(.*?)```", text, re.S):
        with patch.object(socket.socket, "connect", side_effect=AssertionError("Network disabled")), \
                patch("httpx.request", return_value=response) as post, \
                patch("httpx.get", return_value=response) as get, \
                patch("getpass.getpass", return_value="sample"), \
                patch("builtins.input", return_value="sample-request"), patch("builtins.print"):
            exec(compile(code, file, "exec"), {})
        assert post.call_count + get.call_count == (2 if "snapshot =" in code else 1), file
        args, kwargs = (get if get.called else post).call_args
        method = "GET" if get.called else args[0].upper()
        url = args[0] if get.called else args[1]
        path = re.sub(r"^https://[^/]+", "", url)
        if path.startswith("/api/v1/ticker/"):
            assert path.endswith("/NSE:RELIANCE")
            path = "/api/v1/ticker/<string:symbol>"
        key = (method, path)
        assert any((r["method"], r["path"], r["page"]) == (*key, file) for r in pages), (file, key)
        payload = kwargs.get("params" if get.called else "json") or {}
        missing = [k for k, f in routes[key]["request_fields"].items() if f["required"] and k not in payload]
        if payload.get("order_system") and "superorder(" in code:
            # Dhan Super has entry/exit legs instead of generic GTT price and trigger_type.
            missing = [k for k in missing if k not in {"trigger_type", "price"}]
            if "cancelsuperorder(" not in code:
                assert {"entry_pricetype", "target_trigger", "stoploss_trigger"} <= payload.keys()
        assert not missing, (file, missing)
        seen.add(key)
        count += 1
assert seen == set(routes), set(routes) - seen
print(count, "examples across", len(seen), "operations passed")


# The first two blocks form one program. A Live response must stop it before quotes.
tutorial = (docs.parents[1] / "python-sdk.md").read_text(encoding="utf8")
program = "\n".join(re.findall(r"```python\n(.*?)```", tutorial, re.S)[:2])
for mode in ("analyze", "live"):
    replies = [
        httpx.Response(200, json={"status": "success", "mode": mode, "broker": "sample",
                                 "balance_type": "sandbox" if mode == "analyze" else "live",
                                 "mode_version": 42}),
        httpx.Response(200, json={"status": "success", "data": {"ltp": 123}}),
        httpx.Response(200, json={"status": "success", "data": {"total_margin_required": 50}}),
    ]
    with patch.object(socket.socket, "connect", side_effect=AssertionError("Network disabled")), \
            patch("httpx.request", side_effect=replies) as send, \
            patch("getpass.getpass", return_value="sample"), patch("builtins.print") as output:
        try:
            exec(compile(program, "python-sdk.md", "exec"), {})
        except SystemExit as exc:
            assert mode == "live" and "Select Analyze" in str(exc), exc
        else:
            assert mode == "analyze"
            output.assert_any_call("Last traded price:", 123)
            output.assert_any_call("Margin estimate:", {"total_margin_required": 50})
            assert send.call_args.kwargs["json"]["expected_mode_version"] == 42
        paths = [call.args[1].split("/")[-1] for call in send.call_args_list]
        assert paths == (["analyzer", "quotes", "margin"] if mode == "analyze" else ["analyzer"])
print("Walkthrough and Live stop passed")
