# Analyzer Toggle

**Usage.** Metered request. An accepted top-level call can consume one unit. A broker read can count even if the broker later fails.

See [authorization, usage and retry rules](../execution-and-usage.md).

## POST `/api/v1/analyzer/toggle`


## Endpoint URL

This API Function fetches the stock holdings details from the broker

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
    "analyze_mode": false,
    "message": "Analyzer mode switched to live",
    "mode": "live",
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

* **Live Mode (`mode: false`)**: All API calls execute actual broker operations and real trades
* **Analyze Mode (`mode: true`)**: All API calls return simulated responses without executing real trades
* The mode change is applied immediately and affects all subsequent API calls
* Use this endpoint to switch between testing (analyze) and production (live) environments
* The `total_logs` field shows the cumulative count of all analyzer mode operations
* Rate limited to 10 requests per second per API key
* **Important**: Always verify the current mode before executing trading operations to avoid unintended live trades
