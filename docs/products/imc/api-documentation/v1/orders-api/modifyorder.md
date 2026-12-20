---
title: "Modify an order | IMC API"
description: "Change a pending order using its broker ID and inspect its current status after the request."
---

# ModifyOrder

**Usage.** Entry or modification. At most one usage unit per accepted parent request. A verified reduction follows the management rules. For an exposure increase on an RA license, send the published signal ID in `X-Layr0-Signal-Id`.

A pure quantity reduction keeps the instrument, side, price type, price, trigger and disclosure unchanged. The new quantity must exceed verified fills. IMC rechecks the working order before dispatch. Increases and repricing require entry authorization. Missing fill or ownership evidence can return `409 ORDER_EVIDENCE_UNVERIFIED`.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/modifyorder`


## Python SDK

Replace the example values with those of a pending sandbox order. Verify remaining quantity before changing the limit. Use a dedicated Analyze account. The extra analyzer check may count toward usage. [Python walkthrough](../../../python-sdk.md)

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
result = client.modifyorder(
    request_id=request_id,
    strategy="Tutorial",
    order_id="PENDING_ORDER_ID",
    symbol="RELIANCE",
    exchange="NSE",
    action="BUY",
    product="MIS",
    quantity=1,
    price_type="LIMIT",
    price=1200,
)
print(result)
```

## Endpoint URL

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/modifyorder
```



## Sample API Request

```json
{
  "apikey": "<your_app_apikey",
  "strategy": "Test Message",
  "symbol": "USDINR15MAR2483CE",
  "action": "BUY",
  "exchange": "CDS",
  "orderid": "240307000562466",
  "product": "NRML",
  "pricetype": "LIMIT",
  "price": "0.0050",
  "quantity": "1",
  "disclosed_quantity": "0",
  "trigger_price": "0",
  "expected_mode": "analyze",
  "expected_balance_type": "sandbox",
  "expected_mode_version": 7,
  "request_id": "saved-example-001"
}
```



## Sample API Response

```json
{
        "orderid": "240307000562466",
        "status": "success"
}

```



## Parameter Description



| Parameters          | Description        | Mandatory/Optional | Default Value |
| ------------------- | ------------------ | ------------------ | ------------- |
| apikey              | App API key        | Mandatory          | -             |
| strategy            | Strategy name      | Mandatory          | -             |
| symbol              | Trading Symbol     | Mandatory          | -             |
| action              | Action (BUY/SELL)  | Mandatory          | -             |
| exchange            | Exchange           | Mandatory          | -             |
| orderid             | Order ID           | Mandatory          | -             |
| product             | Product type       | Mandatory          | -             |
| pricetype           | Price type         | Mandatory          | -             |
| quantity            | Quantity           | Mandatory          | -             |
| price               | Price              | Mandatory          | 0             |
| trigger\_price      | Trigger price      | Mandatory          | 0             |
| disclosed\_quantity | Disclosed quantity | Mandatory          | 0             |

## Required mode metadata

Copy the current mode, balance type and version from Funds or Analyzer; the values above are illustrative. A fresh request ID identifies each ordinary operation.

| Field | Required | Meaning |
| --- | --- | --- |
| expected_mode | Yes | Current `live` or `analyze` state |
| expected_balance_type | Yes | Current `live` or `sandbox` balance |
| expected_mode_version | Yes | Current API-key mode version |
| request_id | Yes | Caller-generated operation identifier |

Documentation metadata is prohibited in executable requests. See [request validation](../request-json-validation.md).
