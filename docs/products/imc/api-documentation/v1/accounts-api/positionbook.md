---
title: "Broker position book | IMC API"
description: "Review reported quantities and exposure in the selected account after order execution."
---

# PositionBook

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

The JSON schema also accepts an optional `strategy` string. Do not assume a broker-side filter. Match the returned account and instrument records before reconciliation.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/positionbook`


## Python SDK

Review open quantities by exchange, product and symbol before preparing an exit. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.positionbook()
print(result)
```

## Endpoint URL

This API Function fetches the PositionBook details from the broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/positionbook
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
  "data": [
    {
      "average_price": "0.00",
      "exchange": "NSE",
      "product": "MIS",
      "quantity": 0,
      "symbol": "YESBANK"
    },
    {
      "average_price": "0.00",
      "exchange": "NSE",
      "product": "MIS",
      "quantity": -1,
      "symbol": "INFY"
    },
    {
      "average_price": "0.00",
      "exchange": "NSE",
      "product": "MIS",
      "quantity": 1,
      "symbol": "RELIANCE"
    }
  ],
  "status": "success"
}
```



## Request Body



| Parameters | Description | Mandatory/Optional | Default Value |
| ---------- | ----------- | ------------------ | ------------- |
| apikey     | App API key | Mandatory          | -             |
