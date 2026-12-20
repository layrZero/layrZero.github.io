---
title: "Open positions | IMC API"
description: "Check remaining exposure against the expected instrument and broker context after an order or close."
---

# PositionsOpen

**Usage.** Management or reconciliation. No usage unit. Access still requires the applicable identity, mode and ownership checks.

Keep the original binding and mode snapshot. An error reading the position ledger is not a flat position. Zero remaining exposure does not identify which exit filled.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/positionsopen`


`POST /api/v1/positionsopen` is the read-only reconciliation endpoint for strategy exposure.

It is used after `closeposition` and during lifecycle checks to confirm whether a strategy still has broker-side exposure for a symbol/product. It does not place an order, does not close a position, and does not create a protected mode lease.

## Python SDK

Check quantity for the same strategy and product. Zero exposure does not establish the exit price. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
snapshot = client.analyzerstatus()
if (snapshot.get("status") != "success"
        or snapshot.get("mode") != "analyze"
        or snapshot.get("balance_type") != "sandbox"
        or type(snapshot.get("mode_version")) is not int):
    raise SystemExit("Select Analyze and refresh the broker session")
client.set_mode_context(
    expected_mode="analyze", expected_balance_type="sandbox",
    expected_mode_version=snapshot["mode_version"],
)
request_id = input("Saved request ID for this operation: ").strip()
if not request_id:
    raise SystemExit("Save a unique ID before continuing")
result = client.positionsopen(
    request_id=request_id,
    strategy="Tutorial",
    symbol="RELIANCE",
    exchange="NSE",
    product="MIS",
)
print(result)
```

## Endpoint URL

```http
POST https://imc.layr0.org/api/v1/positionsopen
```

## Request

```json
{
  "apikey": "<your_app_apikey>",
  "strategy": "Test Strategy",
  "symbol": "SBIN",
  "exchange": "NSE",
  "product": "CNC",
  "expected_mode": "live",
  "expected_balance_type": "live",
  "expected_mode_version": 7,
  "request_id": "close-check-001"
}
```

## Success Response

```json
{
  "status": "success",
  "quantity": 0
}
```

`quantity = 0` is zero-exposure proof for the submitted strategy, symbol, exchange, and product.

## Parameters

| Parameter | Required | Description |
| --- | --- | --- |
| `apikey` | Yes | IMC API key. |
| `strategy` | Yes | Strategy name used when the position was opened. |
| `symbol` | Yes | Trading symbol. |
| `exchange` | Yes | Exchange code such as `NSE`, `BSE`, `NFO`, or `MCX`. |
| `product` | Yes | Broker product such as `CNC`, `MIS`, or `NRML`. |
| `expected_mode` | Yes | Client's current mode snapshot, usually `live` or `analyze`. |
| `expected_balance_type` | Yes | Client's current balance type, usually `live` or `sandbox`. |
| `expected_mode_version` | Yes | Mode version returned by the latest mode-aware API response. |
| `request_id` | Yes | Caller-generated idempotency/correlation id for this reconciliation read. |

## Mode Safety

`positionsopen` validates API key identity and the mode precondition fields before reading exposure. If the submitted mode snapshot is missing or stale, IMC returns the same mode safety errors used by protected trading endpoints:

```json
{
  "status": "error",
  "error_code": "MODE_PRECONDITION_REQUIRED",
  "message": "Mode precondition required"
}
```

```json
{
  "status": "error",
  "error_code": "SERVER_MODE_SWITCH_DETECTED",
  "message": "Server mode switch detected",
  "mode": "analyze",
  "balance_type": "sandbox",
  "mode_version": 8
}
```

Unlike write endpoints, this endpoint does not acquire or release an `ApiKeyModeLease`.
