---
title: "Analyzer status | IMC API"
description: "Check the selected broker, execution mode, balance type and mode version before preparing a request."
---

# Analyzer Status

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/analyzer`


## Python SDK

Check the broker, mode, balance type and version before preparing an order. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.analyzerstatus()
print(result)
```

## Endpoint URL

Read the current trading mode for this broker key.

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/analyzer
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
    "analyze_mode": false,
    "mode": "live",
    "total_logs": 2
  },
  "status": "success"
}
```



### Request Body

| Parameter | Type   | Required | Description           |
| --------- | ------ | -------- | --------------------- |
| apikey    | string | Yes      | Your IMC API key |

### Response Fields

| Field         | Type    | Description                                                 |
| ------------- | ------- | ----------------------------------------------------------- |
| status        | string  | Status of the API call (success/error)                      |
| data          | object  | Container for response data                                 |
| mode          | string  | Current mode in human-readable format ("analyze" or "live") |
| analyze\_mode | boolean | Current analyzer mode flag (true = analyze, false = live)   |
| total\_logs   | integer | Total number of analyzer logs stored                        |

### Notes

Check the returned mode before trading. Analyze simulates orders but may still use broker market data and consume usage. A refused switch leaves the prior mode in effect.
