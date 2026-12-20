---
title: "Supported intervals | IMC API"
description: "Check available candle intervals before requesting historical data through the selected broker."
---

# Intervals

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/intervals`


## Python SDK

Copy an exact supported interval into history. Preserve its capitalization. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.intervals()
print(result)
```

## Endpoint URL

This API Function responds with supported broker timeframe interval for fetching historical data

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/intervals
```



## Sample API Request

```json
{
    "apikey": "<your_app_apikey>"
}

```

###

## Sample API Response

```json
{
  "data": {
    "days": [
      "D"
    ],
    "hours": [
      "1h",
      "2h",
      "4h"
    ],
    "minutes": [
      "10m",
      "15m",
      "1m",
      "20m",
      "2m",
      "30m",
      "3m",
      "5m"
    ],
    "months": [
      "M"
    ],
    "seconds": [
      "10s",
      "15s",
      "30s",
      "45s",
      "5s"
    ],
    "weeks": [
      "W"
    ]
  },
  "status": "success"
}
```



## Request Body



| Parameters | Description | Mandatory/Optional | Default Value |
| ---------- | ----------- | ------------------ | ------------- |
| apikey     | App API key | Mandatory          | -             |



## Response Fields

| Field   | Type  | Description                              |
| ------- | ----- | ---------------------------------------- |
| seconds | array | List of supported second-based intervals |
| minutes | array | List of supported minute-based intervals |
| hours   | array | List of supported hour-based intervals   |
| days    | array | List of supported daily intervals        |
| weeks   | array | List of supported weekly intervals       |
| months  | array | List of supported monthly intervals      |



## Notes



1. Always check supported intervals first using the intervals API
2. Use exact interval strings from intervals API response
3. All timestamps are in Unix epoch format

## Error Responses

- 401 Unauthorized: Invalid/expired broker session or unauthorized.
- 403 Forbidden: Invalid IMC API key or permission error.
- 429 Too Many Requests: Rate limit exceeded (where detectable).
- 500 Internal Server Error: Unclassified internal failure.

See also: [HTTP Status Codes](../http-status-codes.md) for detailed meanings.
