# ModifyOrder

**Usage.** Entry or modification. At most one usage unit per accepted parent request. A verified reduction follows the management rules. For an exposure increase on an RA license, send the published signal ID in `X-Layr0-Signal-Id`.

A pure quantity reduction keeps the instrument, side, price type, price, trigger and disclosure unchanged. The new quantity must exceed verified fills. IMC rechecks the working order before dispatch. Increases and repricing require entry authorization. Missing fill or ownership evidence can return `409 ORDER_EVIDENCE_UNVERIFIED`.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/modifyorder`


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
