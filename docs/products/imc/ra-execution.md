# Check an RA signal in IMC

Use this checklist for the partner workflow in development. An analyst can confirm publication in [Registered RA](../registered-ra/history.md). A subscriber must check phone delivery, authorization and the broker outcome separately.

## Trace an entry

1. In Vyapar Sanket confirm the selected RA license, active analyst, exact subscribed leaf, expiry and remaining allowance. Check the daily usable capital and [parent allocation](../vyapar-sanket/subscribe-to-a-research-channel.md).
2. In IMC confirm the selected broker, daily login and execution mode. For a simulation, use **Analyze** and check the simulated order book. Keep live trading disabled during tests.
3. Match the signal time, symbol, exchange and action to the app’s record. If approval is required, check the pending request. A stale approval may be refused after an analyst change.
4. Check IMC for an order identifier, current status, fills and remaining exposure. A rejected or pending order does not confirm a position. Reconcile an uncertain result before retrying.

<div className="ra-diagram" role="region" aria-label="OPEN and CLOSE checks diagram" tabIndex={0}>

```mermaid
flowchart TD
  A[Eligible signal received] --> B{Action}
  B -->|OPEN| C{Entry authorized?}
  C -->|No| D[Stop before dispatch]
  C -->|Yes| E[Record one entry receipt]
  B -->|CLOSE| F{Owned position and reduced exposure?}
  F -->|No| D
  F -->|Yes| G[Verify remaining quantity]
  E --> H[Dispatch in selected mode]
  G --> H
  H --> I[Reconcile status and fills]
```

</div>


## Compare usage

For a controlled Analyze test, record the selected license’s usage immediately before the entry. Avoid unrelated requests, including quote refreshes. One accepted RA entry should add one unit. A replay of the same accepted request should reuse its receipt. A denial before authorization should add zero. Broker rejection after acceptance can still count. Compare [usage and billing](./usage-and-billing.md) for the same cycle.

## Manage an existing position

Expiry, exhaustion or a switch can block new entries. Retain the original account, license and broker binding for monitoring and an eligible risk-reducing CLOSE. Reauthenticate if the broker session has expired. A verified exit must reduce an owned position without reversing it or increasing exposure. Check the remaining quantity after a partial fill. If ownership cannot be verified, reconcile directly with the broker before taking further action.
