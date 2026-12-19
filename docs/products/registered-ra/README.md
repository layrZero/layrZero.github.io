---
slug: /products/registered-ra
title: Registered RA
description: Set up ManualSignals Registered RA for Windows, publish strategies and review signals with your team.
---

# Registered RA

**ManualSignals Registered RA** is the Windows terminal for registered research analysts. Use Trader Central to publish the strategy your subscribers will see. Use the terminal to send a signal to that strategy or review a submission from your team.

:::caution[Availability]
These guides describe the 1.0.6 terminal and the partner subscription workflow in development. Access depends on your release and partner account. Broker key verification remains a [known setup issue](./market-data.md). The walkthroughs use fictional accounts and simulated prices.
:::

## Choose your starting point

[Open Layr0 Console Getting Started](https://layr0.org/console/getting-started) to look up the Windows installer for Registered RA (RA Log). Follow the [download and sign-in steps](./setup.md) to select the release for your edition.

| Your role | First task | Next step |
| --- | --- | --- |
| Master admin | [Install and sign in](./setup.md) | [Connect IMC](./market-data.md) and [publish a strategy](./channels.md) |
| Employee | [Sign in through the office portal](./team.md) | [Prepare an OPEN or CLOSE](./signals.md) |
| Subscriber | [Find an analyst](../vyapar-sanket/find-a-research-analyst.md) | [Choose a strategy and plan](../vyapar-sanket/ra-subscriptions.md) |

## Where a signal goes

<div className="ra-diagram" role="region" aria-label="Signal delivery diagram" tabIndex={0}>

```mermaid
flowchart TD
  A[Trader Central publishes a strategy] --> B[RA selects a published channel]
  B --> C[Terminal sends the signal]
  C --> D[Vyapar Sanket checks subscriber access]
  D --> E{Eligible action?}
  E -->|No| F[Stop and show the reason]
  E -->|Yes| G[IMC checks the request]
  G --> H[Analyzer or authorized broker]
```

</div>


A subscriber follows an individual strategy. When an analyst sends a signal, the app checks access and local trading settings. IMC checks the requested action before dispatch. **Sent** in the terminal confirms publication. Check [execution and reconciliation](../imc/ra-execution.md) separately for an order outcome.

**Example.** An analyst publishes *Intraday → Opening Range* under Equity. A subscriber who follows Opening Range receives eligible updates for that strategy. Following it does not add its sibling, Trend Follow.

For operational questions, see [Signal history](./history.md), [Earnings](./earnings.md) and [Troubleshooting](./help.md).
