---
title: "Broker holdings | IMC API"
description: "Read the account’s holdings and inspect reported quantities separately from open positions."
---

# Holdings

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

The JSON schema also accepts an optional `strategy` string. Do not assume a broker-side filter. Match the returned account and instrument records before reconciliation.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/holdings`


## Python SDK

Inspect delivery holdings separately from today’s trading positions. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.holdings()
print(result)
```

## Endpoint URL

This API Function fetches the stock holdings details from the broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/holdings
```



## Sample API Request

```json
{
    "apikey": "<your_app_apikey>"
}

```



## Sample API Response

```json
{
  "data": {
    "holdings": [
      {
        "exchange": "NSE",
        "pnl": 3.27,
        "pnlpercent": 13.04,
        "product": "CNC",
        "quantity": 1,
        "symbol": "BSLNIFTY"
      },
      {
        "exchange": "NSE",
        "pnl": 1.02,
        "pnlpercent": 14.37,
        "product": "CNC",
        "quantity": 1,
        "symbol": "IDEA"
      }
    ],
    "statistics": {
      "totalholdingvalue": 36.46,
      "totalinvvalue": 32.17,
      "totalpnlpercentage": 13.34,
      "totalprofitandloss": 4.29
    }
  },
  "status": "success"
}
```



## Request Body



| Parameters | Description | Mandatory/Optional | Default Value |
| ---------- | ----------- | ------------------ | ------------- |
| apikey     | App API key | Mandatory          | -             |
