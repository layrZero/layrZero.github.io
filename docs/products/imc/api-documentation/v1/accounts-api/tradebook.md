---
title: "Broker trade book | IMC API"
description: "Match individual fills to order records and check executed quantities and prices."
---

# Tradebook

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

The JSON schema also accepts an optional `strategy` string. Do not assume a broker-side filter. Match the returned account and instrument records before reconciliation.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/tradebook`


## Python SDK

Group fills by order ID to reconcile partial executions. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.tradebook()
print(result)
```

## Endpoint URL

This API Function fetches the TradeBook details from the broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/tradebook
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
      "action": "BUY",
      "average_price": 1914.4,
      "exchange": "NSE",
      "orderid": "24120900009388",
      "product": "MIS",
      "quantity": 1,
      "symbol": "INFY",
      "timestamp": "09-Dec-2024 09:16:48",
      "trade_value": 1914.4
    },
    {
      "action": "SELL",
      "average_price": 21.61,
      "exchange": "NSE",
      "orderid": "24120900010875",
      "product": "MIS",
      "quantity": 20,
      "symbol": "YESBANK",
      "timestamp": "09-Dec-2024 09:17:30",
      "trade_value": 432.2
    }
  ],
  "status": "success"
}
```



## Request Body



| Parameters | Description | Mandatory/Optional | Default Value |
| ---------- | ----------- | ------------------ | ------------- |
| apikey     | App API key | Mandatory          | -             |
