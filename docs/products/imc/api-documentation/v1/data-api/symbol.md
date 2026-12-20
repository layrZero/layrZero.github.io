---
title: "Instrument details | IMC API"
description: "Inspect symbol metadata for a selected exchange before constructing an order or quote request."
---

# Symbol

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/symbol`


## Python SDK

Check the instrument metadata, especially lot and tick sizes, before choosing quantity and price. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.symbol(
    symbol="RELIANCE",
    exchange="NSE",
)
print(result)
```

## Endpoint URL

This API Function fetches Quotes from the Broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/symbol
```



## Sample API Request

```json
{
    "apikey": "<your_app_apikey>",
    "symbol":"SBIN", 
    "exchange":"NSE"     
}

```

###

## Sample API Response

```json
{
  "data": {
    "brexchange": "NSE",
    "brsymbol": "ZOMATO-EQ",
    "exchange": "NSE",
    "expiry": "",
    "id": 7162,
    "instrumenttype": "",
    "lotsize": 1,
    "name": "ZOMATO",
    "strike": -0.01,
    "symbol": "ZOMATO",
    "tick_size": 0.01,
    "token": "5097"
  },
  "status": "success"
}
```



## Request Fields



| Parameters | Description    | Mandatory/Optional | Default Value |
| ---------- | -------------- | ------------------ | ------------- |
| apikey     | App API key    | Mandatory          | -             |
| symbol     | Trading symbol | Mandatory          | -             |
| exchange   | Exchange code  | Mandatory          | -             |





## Response Fields

| Field          | Type    | Description                                |
| -------------- | ------- | ------------------------------------------ |
| brexchange     | String  | Broker exchange name                       |
| brsymbol       | String  | Broker-specific symbol                     |
| exchange       | String  | Exchange name (e.g., NSE, BSE)             |
| expiry         | String  | Expiry date (empty for equity instruments) |
| id             | Integer | Unique instrument identifier               |
| instrumenttype | String  | Type of instrument (e.g., EQ, FUT, OPT)    |
| lotsize        | Integer | Lot size (number of units per lot)         |
| name           | String  | Name of the instrument/company             |
| strike         | Float   | Strike price (used in options, -0.01 here) |
| symbol         | String  | Trading symbol                             |
| tick\_size     | Float   | Minimum price movement                     |
| token          | String  | Token ID                                   |

## Error Responses

- 401 Unauthorized: Invalid/expired broker session or unauthorized.
- 403 Forbidden: Invalid IMC API key or permission error.
- 429 Too Many Requests: Rate limit exceeded (where detectable).
- 500 Internal Server Error: Unclassified internal failure.

See also: [HTTP Status Codes](../http-status-codes.md) for detailed meanings.
