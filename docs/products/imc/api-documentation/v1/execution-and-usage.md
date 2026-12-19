---
title: Execution authorization and usage
description: Compare IMC v1 usage rules for entry, management, account and market data requests.
---

# Execution authorization and usage

The tables cover all public IMC v1 operations in source revision `c023e413`. Paths are relative to `/api/v1`. A billing class describes how IMC accounts for an accepted operation. It does not grant access to an account, broker, trading mode or strategy.

## What to send

For an RA entry, keep the [normal broker key and mode fields](./authentication-and-mode-preconditions.md) in the documented request. Put the published signal identifier in the HTTP header, outside the JSON. Use the original ID, never a topic name. For example, an authorized integration preparing a [protected entry](./orders-api/placeprotectedorder.md) adds these headers to that page’s request body.

```http
Content-Type: application/json
X-Layr0-Signal-Id: YOUR_PUBLISHED_SIGNAL_ID
```

On integrations that carry attribution, `X-Layr0-Partner-Id` and `X-Layr0-Franchise-Id` are optional numeric identifiers associated with the signal. IMC accepts up to 191 characters for the usage signal identifier and unsigned decimal attribution codes up to 4294967295. These headers cannot choose a new analyst, grant access or override a server assignment. Keep normal manual trading on a suitable standard license.

Trader Central checks the binding, account, paid cycle, remaining allowance, selected analyst, applicable franchise, exact leaf and unexpired OPEN. For ordinary single entries, match the actual symbol, exchange and side. An accepted RA receipt replaces the ordinary usage event. A denied entry contributes no unit. A broker rejection after dispatch can still count.

### Groups, triggers and approvals

- Basket and multi-option authorizations require an explicitly published matching execution instruction. Order and leg sequence matters. A subset of matching legs is insufficient. Confirm publisher support before relying on grouped RA instructions.
- A generic GTT may create future exposure. For a licensed trigger, verify Auto routing and the matching published execution details. SINGLE uses one positive trigger. OCO requires ordered lower and upper triggers and positive limit prices for both legs. Dhan SUPER uses the protected workflow.
- For supported semi-auto requests, queue acceptance previews eligibility. It does not spend the execution unit. Approval rechecks the original intent, binding, cycle, assignment and signal. A changed target or contract needs fresh review. Do not send a client-created approval scope.
- Smart and single-option targets use the verified change in position. A matching target costs zero. A verified reduction costs zero. An increase requires authorization. Close an existing position before reversing.

## Retry and reconciliation

Save the original `request_id`, signal ID, mode and payload before sending. Never change a request under the same ID. A replayed authorization receipt is not proof of broker execution. A protected placement can recover the original business result. Other operations may reject duplicate requests. Check the appropriate book and status before another attempt, especially after a timeout or partial basket result.

| Result | What to do |
| --- | --- |
| 403, including `VERIFIED_SIGNAL_REQUIRED` or `TOPIC_NOT_SUBSCRIBED` | Check the original signal and subscription. Never retry without RA authorization. |
| 409, including `ORDER_EVIDENCE_UNVERIFIED` or `GTT_CONTEXT_UNVERIFIED` | Match the current binding, active order and strategy. Reconcile before any change. |
| 409, including `CLOSE_BEFORE_REVERSAL` or `POSITION_CLOSE_UNRECONCILED` | Verify outstanding orders, fills and remaining inventory first. |
| 429 with `USAGE_EXHAUSTED` or `ALLOWANCE_EXHAUSTED` | Check the selected license and cycle. Review upgrade or renewal. A rate limit has a different cause. |
| 503 `ENTRY_SERVICE_UNAVAILABLE` | Pause new execution. Reconcile before retrying the unchanged request. |

A valid management request still needs verified ownership. If an earlier analyst’s position remains open after a switch, retain the original account and broker binding. The [protected book](./orders-api/protectedorderbook.md) can supply short-lived evidence for an eligible CLOSE. Neither a receipt nor zero exposure by itself proves an exit price.

## Usage by method

Each link opens the corresponding request and response contract. Validation failures before dispatch do not count. Independently requested market data can still count even when an associated trading action is free.

### Entry or modification, one parent meter (10)

Count the top-level execution once, including nested splits, legs and broker calls. Verified reductions and no-op targets are exceptions.

| Method | Endpoint |
| --- | --- |
| POST | [`/basketorder`](./orders-api/basketorder.md) |
| POST | [`/modifygttorder`](./orders-api/modifygttorder.md) |
| POST | [`/modifyorder`](./orders-api/modifyorder.md) |
| POST | [`/optionsmultiorder`](./orders-api/optionsmultiorder.md) |
| POST | [`/optionsorder`](./orders-api/optionsorder.md) |
| POST | [`/placegttorder`](./orders-api/placegttorder.md) |
| POST | [`/placeorder`](./orders-api/placeorder.md) |
| POST | [`/placeprotectedorder`](./orders-api/placeprotectedorder.md) |
| POST | [`/placesmartorder`](./orders-api/placesmartorder.md) |
| POST | [`/splitorder`](./orders-api/splitorder.md) |

### Management and reconciliation, no usage (10)

These actions consume no entry allowance. A failed ownership check still blocks the action.

| Method | Endpoint |
| --- | --- |
| POST | [`/cancelallorder`](./orders-api/cancelallorder.md) |
| POST | [`/cancelgttorder`](./orders-api/cancelgttorder.md) |
| POST | [`/cancelorder`](./orders-api/cancelorder.md) |
| POST | [`/cancelprotectedorder`](./orders-api/cancelprotectedorder.md) |
| POST | [`/closeposition`](./orders-api/closeposition.md) |
| POST | [`/modifyprotectedorder`](./orders-api/modifyprotectedorder.md) |
| POST | [`/orderstatus`](./orders-api/orderstatus.md) |
| POST | [`/positionsopen`](./orders-api/positionsopen.md) |
| POST | [`/protectedorderbook`](./orders-api/protectedorderbook.md) |
| POST | [`/recoverprotectedorder`](./orders-api/recoverprotectedorder.md) |

### Ordinary usage (18)

An accepted request can consume one unit. The client should avoid repeat polling and should not assume that repeating an ordinary read is free.

| Method | Endpoint |
| --- | --- |
| POST | [`/analyzer`](./accounts-api/analyzer-status.md) |
| POST | [`/analyzer/toggle`](./accounts-api/analyzer-toggle.md) |
| POST | [`/ddpistatus`](./accounts-api/ddpi-status.md) |
| POST | [`/depth`](./data-api/depth.md) |
| POST | [`/expiry`](./data-api/expiry.md) |
| POST | [`/funds`](./accounts-api/funds.md) |
| POST | [`/gttorderbook`](./orders-api/gttorderbook.md) |
| POST | [`/history`](./data-api/history.md) |
| POST | [`/holdings`](./accounts-api/holdings.md) |
| POST | [`/intervals`](./data-api/intervals.md) |
| POST | [`/orderbook`](./accounts-api/orderbook.md) |
| POST | [`/positionbook`](./accounts-api/positionbook.md) |
| POST | [`/quotes`](./data-api/quotes.md) |
| POST | [`/search`](./data-api/search.md) |
| GET | [`/strategy/strategies`](./accounts-api/strategy-analytics.md) |
| POST | [`/symbol`](./data-api/symbol.md) |
| GET | [`/ticker/<string:symbol>`](./data-api/ticker.md) |
| POST | [`/tradebook`](./accounts-api/tradebook.md) |

### Unmetered namespace (14)

These methods do not spend a usage unit. Their normal authentication and request requirements still apply.

| Method | Endpoint |
| --- | --- |
| POST | [`/brokers/active`](./accounts-api/brokers-active.md) |
| GET | [`/chart`](./chart.md) |
| POST | [`/chart`](./chart.md) |
| GET | [`/instruments`](./data-api/instruments.md) |
| POST | [`/margin`](./accounts-api/margin.md) |
| POST | [`/market/holidays`](./data-api/market-holidays.md) |
| POST | [`/market/timings`](./data-api/market-timings.md) |
| POST | [`/multiquotes`](./data-api/multiquotes.md) |
| POST | [`/optionchain`](./data-api/optionchain.md) |
| POST | [`/optiongreeks`](./data-api/optiongreeks.md) |
| POST | [`/optionsymbol`](./data-api/optionsymbol.md) |
| POST | [`/ping`](./accounts-api/ping.md) |
| POST | [`/pnl/symbols`](./accounts-api/pnl-symbols.md) |
| POST | [`/syntheticfuture`](./accounts-api/syntheticfuture.md) |
