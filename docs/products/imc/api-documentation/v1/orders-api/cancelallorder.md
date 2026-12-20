---
title: "Cancel open orders | IMC API"
description: "Check the scope of a cancellation request and reconcile any orders that filled while it was pending."
---

# CancelAllOrder

**Usage.** Management or reconciliation. No usage unit. Access still requires the applicable identity, mode and ownership checks.

The schema permits omitting `strategy`. Specify it to restrict the scope. IMC matches working order IDs against the original ledger and fresh broker book. Protected orders use their dedicated controls. Review individual cancellation outcomes.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/cancelallorder`


## Python SDK

This is a bulk action. Review the complete pending book first and check every outcome afterwards. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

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
result = client.cancelallorder(
    request_id=request_id,
    strategy="Tutorial",
)
print(result)
```

## Endpoint URL

```
Hosted URL   :  POST https://imc.layr0.org/api/v1/cancelallorder
```



## Sample API Request

```json
{
  "apikey": "<your_app_apikey>",
  "strategy": "Test Strategy",
  "expected_mode": "analyze",
  "expected_balance_type": "sandbox",
  "expected_mode_version": 7,
  "request_id": "saved-example-001"
}
```



## Sample API Response

```json
{
  "canceled_orders": [
    "24120600373935",
    "24120600373918",
    "24120600373901",
    "24120600373890"
  ],
  "failed_cancellations": [],
  "message": "Canceled 4 orders. Failed to cancel 0 orders.",
  "status": "success"
}
```

###

## Parameters Description

| Parameters | Description   | Mandatory/Optional | Default Value |
| ---------- | ------------- | ------------------ | ------------- |
| apikey     | App API key   | Mandatory          | -             |
| strategy | Strategy scope | Optional | null |

## Required mode metadata

Copy the current mode, balance type and version from Funds or Analyzer; the values above are illustrative. A fresh request ID identifies each ordinary operation.

| Field | Required | Meaning |
| --- | --- | --- |
| expected_mode | Yes | Current `live` or `analyze` state |
| expected_balance_type | Yes | Current `live` or `sandbox` balance |
| expected_mode_version | Yes | Current API-key mode version |
| request_id | Yes | Caller-generated operation identifier |

Documentation metadata is prohibited in executable requests. See [request validation](../request-json-validation.md).
