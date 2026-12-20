---
title: "Switch Analyzer mode | IMC API"
description: "Review the mode change request and retrieve a fresh snapshot before sending another operation."
---

# Analyzer Toggle

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/analyzer/toggle`


## Python SDK

This changes the broker mode. Request Analyze only on a test account. Read analyzerstatus again and discard any old mode snapshot. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.analyzertoggle(mode=True)
print(result)
```

## Endpoint URL

Request a mode change for this broker key.

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/analyzer/toggle
```



## Sample API Request

```json
{
    "apikey": "<your_app_apikey>",
    "mode": true
}

```



## Sample API Response

```json
{
  "data": {
    "analyze_mode": true,
    "message": "Analyzer mode switched to analyze",
    "mode": "analyze",
    "total_logs": 2
  },
  "status": "success"
}
```



### Request Body

| Parameter | Type    | Required | Description                                |
| --------- | ------- | -------- | ------------------------------------------ |
| apikey    | string  | Yes      | Your IMC API key                      |
| mode      | boolean | Yes      | Target mode (true = analyze, false = live) |

### Response Fields

| Field         | Type    | Description                                                 |
| ------------- | ------- | ----------------------------------------------------------- |
| status        | string  | Status of the API call (success/error)                      |
| data          | object  | Container for response data                                 |
| mode          | string  | Current mode in human-readable format ("analyze" or "live") |
| analyze\_mode | boolean | Current analyzer mode flag (true = analyze, false = live)   |
| total\_logs   | integer | Total number of analyzer logs stored                        |
| message       | string  | Confirmation message about the mode change                  |

### Notes

Check the returned mode before trading. Analyze simulates orders but may still use broker market data and consume usage. A refused switch leaves the prior mode in effect.
