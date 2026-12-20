---
title: "Broker funds | IMC API"
description: "Read available cash, collateral and margin figures from the selected broker. Preserve decimal precision."
---

# Funds

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/funds`


## Python SDK

Read availablecash from data after checking success. It can be a decimal string. [Python walkthrough](../../../python-sdk.md)

```python
from getpass import getpass
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")
result = client.funds()
print(result)
```

## Endpoint URL

This API Function Fetches Funds and Margin Details of the Connected Trading Account

```http
Hosted URL   :  POST https://imc.layr0.org/api/v1/funds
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
    "availablecash": "18083.01",
    "collateral": "0.00",
    "m2mrealized": "0.00",
    "m2munrealized": "0.00",
    "utiliseddebits": "0.00"
  },
  "status": "success"
}
```



## Request Body



| Parameters | Description | Mandatory/Optional | Default Value |
| ---------- | ----------- | ------------------ | ------------- |
| apikey     | App API key | Mandatory          | -             |



## Response fields

Check `status` before reading `data`. The sample shows `availablecash`, `collateral`, realized and unrealized mark-to-market amounts (`m2mrealized`, `m2munrealized`) and `utiliseddebits`. Preserve decimal precision when converting strings.
