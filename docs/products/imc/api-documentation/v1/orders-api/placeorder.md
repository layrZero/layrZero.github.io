---
title: "Place an order | IMC API"
description: "Prepare an order in Analyze mode and retain the broker order ID for status and fill checks."
---

# Placeorder

**Usage.** Entry or modification. At most one usage unit per accepted parent request. A verified reduction follows the management rules. For an exposure increase on an RA license, send the published signal ID in `X-Layr0-Signal-Id`.

For an RA entry, the published OPEN must match the symbol, exchange and side. Optional `underlying_ltp` is a floating-point reference price for an options execution (default `null`). It does not replace the requested order price.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/placeorder`



## Python SDK

Simulate a single share. Save the returned order ID for orderstatus. Acceptance alone does not prove a fill. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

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
result = client.placeorder(
    request_id=request_id,
    strategy="Tutorial",
    symbol="RELIANCE",
    exchange="NSE",
    action="BUY",
    product="MIS",
    quantity=1,
    price_type="MARKET",
)
print(result)
```

## Endpoint URL

This API Function Place Orders to the Broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/placeorder
```

```json
{
  "apikey": "<your_app_apikey>",
  "strategy": "Test Strategy",
  "symbol": "SAIL",
  "action": "BUY",
  "exchange": "NSE",
  "pricetype": "MARKET",
  "product": "MIS",
  "quantity": "1",
  "expected_mode": "analyze",
  "expected_balance_type": "sandbox",
  "expected_mode_version": 7,
  "request_id": "saved-example-001"
}
```



## Sample API Request

```json
{
  "apikey": "your_app_apikey",
  "strategy": "Test Strategy",
  "exchange": "NSE",
  "symbol": "BHEL",
  "action": "BUY",
  "product": "MIS",
  "pricetype": "MARKET",
  "quantity": "1",
  "price": "0",
  "trigger_price": "0",
  "disclosed_quantity": "0",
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
    "orderid": "240307000614705",
    "status": "success"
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
