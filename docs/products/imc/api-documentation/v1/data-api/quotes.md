---
title: "Instrument quotes | IMC API"
description: "Read the last traded price for one symbol and handle missing quote fields before use."
---

# Quotes

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/quotes`


## Python SDK

Read data.ltp only after success. A quote is a market observation, not an execution price. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.quotes(
    symbol="RELIANCE",
    exchange="NSE",
)
print(result)
```

## Endpoint URL

This API Function fetches Quotes from the Broker

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/quotes
```



## Sample API Request

```json
{
    "apikey": "<your_app_apikey>",
    "symbol": "WIPRO",
    "exchange": "NSE"     
}

```

###

## Sample API Response

```json
{
  "data": {
    "ask": 265.92,
    "bid": 265.84,
    "high": 270,
    "low": 265.32,
    "ltp": 265.93,
    "oi": 106860000,
    "open": 269,
    "prev_close": 268.52,
    "volume": 4214304,
    "timestamp": 1621818065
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



| Field       | Type   | Description                  |
| ----------- | ------ | ---------------------------- |
| bid         | number | Best bid price               |
| ask         | number | Best ask price               |
| open        | number | Opening price                |
| high        | number | High price                   |
| low         | number | Low price                    |
| ltp         | number | Last traded price            |
| oi          | number | Open Interest                |
| prev\_close | number | Previous day's closing price |
| volume      | number | Total traded volume          |
| timestamp   | number | Unix epoch time for the quote|

## Error Responses

- 401 Unauthorized: Invalid/expired broker session or unauthorized.
- 403 Forbidden: Invalid IMC API key or permission error.
- 429 Too Many Requests: Rate limit exceeded (where detectable).
- 500 Internal Server Error: Unclassified internal failure.

See also: [HTTP Status Codes](../http-status-codes.md) for detailed meanings.
