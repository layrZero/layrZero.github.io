---
title: "Python SDK for Indian broker APIs"
description: "Check the IMC session, read a price and estimate margin in Analyze mode. Follow Python examples that stop before placing an order."
---

# Python SDK

Build a small program that checks the connection, reads a quote and estimates margin in Analyze mode. The program stops before placing an order. Each endpoint below also has its own Python example.

## 1. Install the package

Use Python 3.10 or later in a fresh environment. These PowerShell commands install [layr0-IMC on PyPI](https://pypi.org/project/layr0-IMC/1.2.0/) and show the version used by this tutorial.

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install "layr0-IMC==1.2.0"
python -m pip show layr0-IMC
```

[Connect your broker](./connect-brokers/brokers/README.md), select **Analyze** for a dedicated test account and copy the broker-bound key from **API Keys**. Your broker app secret stays in IMC. The Python import uses an underscore in `layr0_imc`. Supply the host without `/api/v1`.

## 2. Check the session

Save this block as `check_imc.py`. Run `python check_imc.py` and enter the key at the hidden prompt. Read operations can [consume usage](./api-documentation/v1/execution-and-usage.md).

```python
from getpass import getpass
from uuid import uuid4
from layr0_imc import api

client = api(api_key=getpass("IMC key: "), host="https://imc.layr0.org")

def checked(reply):
    if not isinstance(reply, dict) or reply.get("status") != "success":
        raise SystemExit("Request failed. Check the session and response privately.")
    return reply

state = checked(client.analyzerstatus())
print(state.get("broker"), state.get("mode"), state.get("balance_type"))
if (state.get("mode") != "analyze" or state.get("balance_type") != "sandbox"
        or type(state.get("mode_version")) is not int):
    raise SystemExit("Select Analyze in IMC and run the check again.")

client.set_mode_context(
    expected_mode="analyze",
    expected_balance_type="sandbox",
    expected_mode_version=state["mode_version"],
)
```

Expect your broker followed by `analyze sandbox`. If another broker appears, stop and select the correct key. When the mode changes, start over with a new snapshot. The example version `7` on reference pages is illustrative.

## 3. Read a price and estimate margin

Append this block to the same file and run it again. Use [Search](./api-documentation/v1/data-api/search.md) to find an exact trading symbol. A market quote is independent of the simulated fill.

```python
instrument = {"exchange": "NSE", "symbol": "RELIANCE"}
quote = checked(client.quotes(**instrument))
ltp = (quote.get("data") or {}).get("ltp")
if ltp is None:
    raise SystemExit("No LTP. Check the symbol, exchange and data access.")
print("Last traded price:", ltp)

estimate = checked(client.margin(
    request_id=str(uuid4()),
    positions=[dict(instrument, action="BUY", quantity="1",
                    product="MIS", pricetype="MARKET")],
))
print("Margin estimate:", estimate.get("data"))
```

The example asks for one share. Compare the estimate with [Funds](./api-documentation/v1/accounts-api/funds.md) and check the broker’s response. A margin check does not reserve funds or authorize execution.

## 4. Follow a simulated order

1. On a dedicated standard Analyze account, open [Place order](./api-documentation/v1/orders-api/placeorder.md). Save a unique request ID before submission. For RA licenses, first read [signal authorization](./api-documentation/v1/execution-and-usage.md). A manual sample cannot supply an authorized RA signal.
2. Keep the submitted parameters, request ID and returned broker order ID together. If the response is lost, reconcile the [order book](./api-documentation/v1/accounts-api/orderbook.md) before considering a retry. Reuse the same ID only for the same operation.
3. Check [order status](./api-documentation/v1/orders-api/orderstatus.md) and [fills](./api-documentation/v1/accounts-api/tradebook.md). An acknowledgement can precede a partial fill or rejection.
4. Check [strategy exposure](./api-documentation/v1/orders-api/positionsopen.md) using the original strategy, exchange, symbol and product. Review the scope of [close position](./api-documentation/v1/orders-api/closeposition.md) before using a bulk exit. Recheck quantity after the exit. Zero quantity alone cannot establish a fill price.

## Find a Python example

Each link opens the endpoint page. In snippets with placeholders, replace `YOUR_IMC_HOST` with `imc.layr0.org` for hosted IMC and load the key privately. Replace sample dates, trigger IDs and mode versions with current values. Keep request IDs stable across retries. The chart page covers both methods.

### Account and session

| IMC operation | Python method |
| --- | --- |
| [`POST analyzer`](./api-documentation/v1/accounts-api/analyzer-status.md) | `analyzerstatus()` |
| [`POST analyzer/toggle`](./api-documentation/v1/accounts-api/analyzer-toggle.md) | `analyzertoggle()` |
| [`POST brokers/active`](./api-documentation/v1/accounts-api/brokers-active.md) | `brokers_active()` |
| [`POST ddpistatus`](./api-documentation/v1/accounts-api/ddpi-status.md) | `ddpistatus()` |
| [`POST funds`](./api-documentation/v1/accounts-api/funds.md) | `funds()` |
| [`POST holdings`](./api-documentation/v1/accounts-api/holdings.md) | `holdings()` |
| [`POST margin`](./api-documentation/v1/accounts-api/margin.md) | `margin()` |
| [`POST orderbook`](./api-documentation/v1/accounts-api/orderbook.md) | `orderbook()` |
| [`POST ping`](./api-documentation/v1/accounts-api/ping.md) | `ping()` |
| [`POST pnl/symbols`](./api-documentation/v1/accounts-api/pnl-symbols.md) | `pnl_symbols()` |
| [`POST positionbook`](./api-documentation/v1/accounts-api/positionbook.md) | `positionbook()` |
| [`GET strategy/strategies`](./api-documentation/v1/accounts-api/strategy-analytics.md) | `strategy_analytics()` |
| [`POST syntheticfuture`](./api-documentation/v1/accounts-api/syntheticfuture.md) | `syntheticfuture()` |
| [`POST tradebook`](./api-documentation/v1/accounts-api/tradebook.md) | `tradebook()` |

### Market data

| IMC operation | Python method |
| --- | --- |
| [`POST depth`](./api-documentation/v1/data-api/depth.md) | `depth()` |
| [`POST expiry`](./api-documentation/v1/data-api/expiry.md) | `expiry()` |
| [`POST history`](./api-documentation/v1/data-api/history.md) | `history()` |
| [`GET instruments`](./api-documentation/v1/data-api/instruments.md) | `instruments()` |
| [`POST intervals`](./api-documentation/v1/data-api/intervals.md) | `intervals()` |
| [`POST market/holidays`](./api-documentation/v1/data-api/market-holidays.md) | `holidays()` |
| [`POST market/timings`](./api-documentation/v1/data-api/market-timings.md) | `timings()` |
| [`POST multiquotes`](./api-documentation/v1/data-api/multiquotes.md) | `multiquotes()` |
| [`POST optionchain`](./api-documentation/v1/data-api/optionchain.md) | `optionchain()` |
| [`POST optiongreeks`](./api-documentation/v1/data-api/optiongreeks.md) | `optiongreeks()` |
| [`POST optionsymbol`](./api-documentation/v1/data-api/optionsymbol.md) | `optionsymbol()` |
| [`POST quotes`](./api-documentation/v1/data-api/quotes.md) | `quotes()` |
| [`POST search`](./api-documentation/v1/data-api/search.md) | `search()` |
| [`POST symbol`](./api-documentation/v1/data-api/symbol.md) | `symbol()` |
| [`GET ticker/<string:symbol>`](./api-documentation/v1/data-api/ticker.md) | `ticker()` |

### Orders and reconciliation

| IMC operation | Python method |
| --- | --- |
| [`POST basketorder`](./api-documentation/v1/orders-api/basketorder.md) | `basketorder()` |
| [`POST cancelallorder`](./api-documentation/v1/orders-api/cancelallorder.md) | `cancelallorder()` |
| [`POST cancelgttorder`](./api-documentation/v1/orders-api/cancelgttorder.md) | `cancelgttorder()`, `cancelsuperorder()` |
| [`POST cancelorder`](./api-documentation/v1/orders-api/cancelorder.md) | `cancelorder()` |
| [`POST cancelprotectedorder`](./api-documentation/v1/orders-api/cancelprotectedorder.md) | `cancelprotectedorder()` |
| [`POST closeposition`](./api-documentation/v1/orders-api/closeposition.md) | `closeposition()` |
| [`POST gttorderbook`](./api-documentation/v1/orders-api/gttorderbook.md) | `gttorderbook()` |
| [`POST modifygttorder`](./api-documentation/v1/orders-api/modifygttorder.md) | `modifygttorder()`, `modifysuperorder()` |
| [`POST modifyorder`](./api-documentation/v1/orders-api/modifyorder.md) | `modifyorder()` |
| [`POST modifyprotectedorder`](./api-documentation/v1/orders-api/modifyprotectedorder.md) | `modifyprotectedorder()` |
| [`POST optionsmultiorder`](./api-documentation/v1/orders-api/optionsmultiorder.md) | `optionsmultiorder()` |
| [`POST optionsorder`](./api-documentation/v1/orders-api/optionsorder.md) | `optionsorder()` |
| [`POST orderstatus`](./api-documentation/v1/orders-api/orderstatus.md) | `orderstatus()` |
| [`POST placegttorder`](./api-documentation/v1/orders-api/placegttorder.md) | `placegttorder()`, `placesuperorder()` |
| [`POST placeorder`](./api-documentation/v1/orders-api/placeorder.md) | `placeorder()` |
| [`POST placeprotectedorder`](./api-documentation/v1/orders-api/placeprotectedorder.md) | `placeprotectedorder()` |
| [`POST placesmartorder`](./api-documentation/v1/orders-api/placesmartorder.md) | `placesmartorder()` |
| [`POST positionsopen`](./api-documentation/v1/orders-api/positionsopen.md) | `positionsopen()` |
| [`POST protectedorderbook`](./api-documentation/v1/orders-api/protectedorderbook.md) | `protectedorderbook()` |
| [`POST recoverprotectedorder`](./api-documentation/v1/orders-api/recoverprotectedorder.md) | `recoverprotectedorder()` |
| [`POST splitorder`](./api-documentation/v1/orders-api/splitorder.md) | `splitorder()` |

### Chart

| IMC operation | Python method |
| --- | --- |
| [`GET chart`](./api-documentation/v1/chart.md) | `chart()` |
| [`POST chart`](./api-documentation/v1/chart.md) | `chart()` |

## WebSocket connection

The REST protected-order update does not change WebSocket behavior. Configure the feed URL and call the existing explicit connect method:

```python
from layr0_imc import api
client = api(api_key="YOUR_API_KEY", ws_url="wss://YOUR_IMC_WEBSOCKET_HOST")
connected = client.connect()
```

The client constructor has no `auto_reconnect` parameter; automatic reconnect is not introduced by this release.

## Protected-order availability and SDK compatibility

SDK baseline 1.1.5; protected APIs in SDK 1.2.0, verified against IMC `a995f3e` (contract v2 originated at `364acaf`). Production registration for this release: Dhan, Upstox, Zerodha and FYERS. Angel One is blocked in development and production. See [release and migration details](releases/protected-order-release.md). The protected-order APIs are available in IMC. SDK 1.2.0 is the compatibility version that includes the corresponding Python client methods; SDK 1.1.5 is the prior package baseline.

See [protected API method signatures and examples](./api-documentation/v1/orders-api/protected-orders.md), [DDPI status](./api-documentation/v1/accounts-api/ddpi-status.md), and [Dhan Super Orders](./api-documentation/v1/orders-api/dhan-super-orders.md).
