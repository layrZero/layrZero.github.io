---
description: Learn what counts toward India Market Connector usage, how to pay your invoice, and how Vyapar Sanket signal usage is credited.
---

# IMC usage and billing

Trader Central manages your India Market Connector (IMC) license and invoices. You can pay the same IMC invoice from Trader Central or Vyapar Sanket. If you use a research analyst's signal through Vyapar Sanket, eligible usage can also be credited to that analyst.

## Set up your IMC license

1. Open [Trader Central](https://layr0.org/console/) and enable India Market Connector.
2. Generate or select a license for the Indian Domestic market.
3. Sign in to IMC with your licensed email, select that license, and connect a supported broker. Follow [Broker Setup](./broker-setup-and-local-deployment.md) for the steps for your broker.

## What counts toward usage

IMC records usage for actions covered by your license. For example, placing an order through [Placeorder](./api-documentation/v1/orders-api/placeorder.md) is a metered action. A [Ping](./api-documentation/v1/accounts-api/ping.md) request checks whether IMC has stored broker authentication and is not metered. Check the individual [API reference](./api-documentation/v1/README.md) for the behavior of a specific endpoint.

## RA subscriptions in development

In the development app, open Search → Partners and choose an individual topic. Topics under the same research analyst share the allowance for one 14-day cycle. Open Profile → Licenses and usage to see the selected plan and remaining calls.

Switching analysts keeps the current cycle and used calls. A higher price requires only the amount above the gross value already settled. The existing subscription stays in effect while that difference is pending. A paid renewal starts a new cycle. An upgrade keeps the original end date.

See [subscription choices](../vyapar-sanket/ra-subscriptions.md) and [trace a signal in IMC](./ra-execution.md) to compare payment, accepted usage and fills.

## Understand and pay your invoice

| Billing type | How it works |
| --- | --- |
| **Prepaid** | You pay upfront for the allowance included in your plan. Check the invoice for the allowance and billing period. |
| **Postpaid** | Your bill is based on billable usage for the period. Check the invoice for the amount due before paying. |

Open the invoice in Trader Central or Vyapar Sanket, complete checkout in either, and check the invoice status after payment. Both payment flows apply to the same invoice, so you only need to pay it once. If payment is pending, check its status before attempting another payment.

## How signal usage is credited

When you use a research analyst's signal through Vyapar Sanket, eligible usage is attributed to the analyst who supplied that signal. This applies whether you submit the signal manually through the app or use its automatic workflow. Subscribing to a channel or receiving a signal alone does not count as using it.

For example, if you subscribe to Analyst A's channel and later use a signal from Analyst B, the eligible usage of that signal is credited to Analyst B. Your IMC usage still belongs to your own license.

Signal usage attribution was added in IMC 2.0.29.

## Where to find the partner agreement

Partners can sign in to [Trader Central](https://layr0.org/console/), open **Settings**, and select **Download partner agreement (PDF)**.
