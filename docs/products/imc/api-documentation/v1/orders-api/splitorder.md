---
title: "Split orders | IMC API"
description: "Review child order quantities and reconcile each result with the requested total."
---

# SplitOrder

**Usage.** Entry or modification. At most one usage unit per accepted parent request. A verified reduction follows the management rules. For an exposure increase on an RA license, send the published signal ID in `X-Layr0-Signal-Id`.

The signal must match the instrument and side. Supply optional `trigger_price` (non-negative float, default 0) and `disclosed_quantity` (non-negative integer, default 0) on the parent. Inspect each child outcome before taking further action.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/splitorder`


## Python SDK

Split four units into two parts. Reconcile the child IDs before considering a retry. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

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
result = client.splitorder(
    request_id=request_id,
    strategy="Tutorial",
    symbol="RELIANCE",
    exchange="NSE",
    action="BUY",
    product="MIS",
    quantity=4,
    splitsize=2,
)
print(result)
```

## Endpoint URL

This API Function Place Split Orders to the Broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/splitorder
```



## Sample API Request

```json
{
  "apikey": "<your_app_apikey>",
  "strategy": "Test Strategy",
  "exchange": "NSE",
  "symbol": "YESBANK",
  "action": "SELL",
  "quantity": "105",
  "splitsize": "20",
  "pricetype": "MARKET",
  "product": "MIS",
  "expected_mode": "analyze",
  "expected_balance_type": "sandbox",
  "expected_mode_version": 7,
  "request_id": "saved-example-001"
}
```

###

## Sample API Response

```json
{
  "results": [
    {
      "order_num": 1,
      "orderid": "24120900343417",
      "quantity": 20,
      "status": "success"
    },
    {
      "order_num": 2,
      "orderid": "24120900343419",
      "quantity": 20,
      "status": "success"
    },
    {
      "order_num": 3,
      "orderid": "24120900343420",
      "quantity": 20,
      "status": "success"
    },
    {
      "order_num": 4,
      "orderid": "24120900343418",
      "quantity": 20,
      "status": "success"
    },
    {
      "order_num": 5,
      "orderid": "24120900343421",
      "quantity": 20,
      "status": "success"
    },
    {
      "order_num": 6,
      "orderid": "24120900343416",
      "quantity": 5,
      "status": "success"
    }
  ],
  "split_size": 20,
  "status": "success",
  "total_quantity": 105
}
```

###

## Parameter Description



| Parameters          | Description        | Mandatory/Optional | Default Value |
| ------------------- | ------------------ | ------------------ | ------------- |
| apikey              | App API key        | Mandatory          | -             |
| strategy            | Strategy name      | Mandatory          | -             |
| exchange            | Exchange code      | Mandatory          | -             |
| symbol              | Trading symbol     | Mandatory          | -             |
| action              | Action (BUY/SELL)  | Mandatory          | -             |
| product             | Product type       | Optional           | MIS           |
| pricetype           | Price type         | Optional           | MARKET        |
| quantity            | Quantity           | Mandatory          | -             |
| price               | Price              | Optional           | 0             |
| trigger\_price      | Trigger price      | Optional           | 0             |
| disclosed\_quantity | Disclosed quantity | Optional           | 0             |

## Required mode metadata

Copy the current mode, balance type and version from Funds or Analyzer; the values above are illustrative. A fresh request ID identifies each ordinary operation.

| Field | Required | Meaning |
| --- | --- | --- |
| expected_mode | Yes | Current `live` or `analyze` state |
| expected_balance_type | Yes | Current `live` or `sandbox` balance |
| expected_mode_version | Yes | Current API-key mode version |
| request_id | Yes | Caller-generated operation identifier |

Documentation metadata is prohibited in executable requests. See [request validation](../request-json-validation.md).
