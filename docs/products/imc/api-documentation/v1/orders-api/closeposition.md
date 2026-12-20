---
title: "Close a position | IMC API"
description: "Review position identity, mode and quantity before requesting a close. Confirm residual exposure afterwards."
---

# ClosePosition

**Usage.** Management or reconciliation. No usage unit. Access still requires the applicable identity, mode and ownership checks.

The schema permits omitting `strategy`, which can broaden the close beyond a single strategy. Specify the original strategy for a scoped close. Reconcile `POSITION_CLOSE_UNRECONCILED` or `TARGET_OPERATION_IN_FLIGHT` before submitting again. Check each returned order ID, filled quantity and remaining exposure.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/closeposition`


`POST /api/v1/closeposition` closes broker-side exposure for a submitted strategy.

After a successful close request, callers should verify exposure with `POST /api/v1/positionsopen`. A `positionsopen` response with `quantity = 0` is zero-exposure proof. A `closeposition` response with `NO_STRATEGY_EXPOSURE` is also zero-exposure proof.

## Python SDK

This is a bulk exit. Check the account and all positions first. Reconcile each symbol afterwards with positionsopen. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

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
result = client.closeposition(
    request_id=request_id,
    strategy="Tutorial",
)
print(result)
```

## Endpoint URL

```
Hosted URL   :  POST https://imc.layr0.org/api/v1/closeposition
```



## Sample API Request

```json
{
  "apikey": "<your_app_apikey>",
  "strategy": "Test Strategy",
  "expected_mode": "live",
  "expected_balance_type": "live",
  "expected_mode_version": 7,
  "request_id": "close-001"
}
```



## Sample API Response

```json
{
  "message": "All Open Positions SquaredOff",
  "status": "success"
}
```

###

## Parameters Description

| Parameters | Description   | Mandatory/Optional | Default Value |
| ---------- | ------------- | ------------------ | ------------- |
| apikey     | App API key   | Mandatory          | -             |
| strategy | Strategy scope | Optional | null |
| expected_mode | Client mode snapshot | Mandatory | - |
| expected_balance_type | Client balance type snapshot | Mandatory | - |
| expected_mode_version | Client mode version snapshot | Mandatory | - |
| request_id | Unique request id | Mandatory | - |
