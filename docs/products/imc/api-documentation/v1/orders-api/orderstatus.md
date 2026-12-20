---
title: "Order status | IMC API"
description: "Look up an existing broker order and investigate unresolved identity or fill evidence."
---

# OrderStatus

**Usage.** Management or reconciliation. No usage unit. Access still requires the applicable identity, mode and ownership checks.

Use the original order ID, strategy and binding. A `409 ORDER_EVIDENCE_UNVERIFIED` is an unresolved identity or order check, not evidence of a cancelled or filled order.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/orderstatus`


## Python SDK

Use the broker order ID returned by placement. The request ID identifies this status check. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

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
result = client.orderstatus(
    request_id=request_id,
    strategy="Tutorial",
    order_id="SAVED_ORDER_ID",
)
print(result)
```

## Endpoint URL

```
Hosted URL   :  POST https://imc.layr0.org/api/v1/orderstatus
```



## Sample API Request

```json
{
  "apikey": "<your_app_apikey>",
  "strategy": "Test Strategy",
  "orderid": "24120900146469",
  "expected_mode": "analyze",
  "expected_balance_type": "sandbox",
  "expected_mode_version": 7,
  "request_id": "saved-example-001"
}
```



## Sample API Response

```json
{
  "data": {
    "action": "BUY",
    "exchange": "NSE",
    "order_status": "complete",
    "orderid": "24120900146469",
    "price": 21.81,
    "pricetype": "MARKET",
    "product": "CNC",
    "quantity": 10,
    "symbol": "YESBANK",
    "timestamp": "09-Dec-2024 10:53:31",
    "trigger_price": 0
  },
  "status": "success"
}
```

###

## Parameters Description

| Parameters | Description   | Mandatory/Optional | Default Value |
| ---------- | ------------- | ------------------ | ------------- |
| apikey     | App API key   | Mandatory          | -             |
| strategy   | Strategy name | Mandatory          | -             |
| orderid    | Order Id      | Mandatory          | -             |

## Required mode metadata

Copy the current mode, balance type and version from Funds or Analyzer; the values above are illustrative. A fresh request ID identifies each ordinary operation.

| Field | Required | Meaning |
| --- | --- | --- |
| expected_mode | Yes | Current `live` or `analyze` state |
| expected_balance_type | Yes | Current `live` or `sandbox` balance |
| expected_mode_version | Yes | Current API-key mode version |
| request_id | Yes | Caller-generated operation identifier |

Documentation metadata is prohibited in executable requests. See [request validation](../request-json-validation.md).
