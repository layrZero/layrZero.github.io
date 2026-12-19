# Manage a research subscription

Partner features depend on your app release and account. Use **Profile → Licenses and usage** to check the selected license, analyst, plan, cycle end, calls used and calls remaining. If your app lacks these options, check availability before paying.

## Choose a strategy

1. In **Search → Partners**, expand the analyst and group. Read the strategy description and main topic. Tap **Subscribe** on one leaf. A group does not subscribe you to every child.
2. Complete account verification if prompted. An optional Agent code belongs to initial registration. A standard license and an RA subscription are separate. Select the intended RA tier and review the server quote.
3. If the same analyst is active, additional eligible leaves share the cycle allowance. Use **Unsubscribe** on the individual strategy to stop following it. Verify the resulting state before leaving.
4. If an invoice already exists, resume that invoice. Review eligible coupons and the final amount in hosted checkout. Even a fully discounted invoice needs confirmation.

## Check payment and activation

After checkout, refresh the exact invoice and confirm Paid. Check the active analyst, tier, cycle and selected leaf. If payment was captured but the old selection remains, keep the invoice reference and request reconciliation. Avoid a second purchase. A missing invoice alone does not prove payment.

<div className="ra-diagram" role="region" aria-label="Subscription changes diagram" tabIndex={0}>

```mermaid
flowchart TD
  A[Select a leaf] --> B{Current subscription?}
  B -->|None| C[Choose tier and settle invoice]
  B -->|Same analyst| D[Follow selected leaf]
  B -->|Different analyst| E{Extra amount due?}
  E -->|No| F[Confirm immediate switch]
  E -->|Yes| G[Keep current access pending payment]
  G -->|Paid and activated| F
  C -->|Activated| D
  F --> D
  D --> H{Allowance used up?}
  H -->|Upgrade| I[Keep usage and expiry]
  H -->|Renew| J[Fresh paid 14-day cycle]
```

</div>


## Compare the choices

| Action | Payment | Usage and expiry |
| --- | --- | --- |
| Switch to an equal or cheaper analyst | No extra charge or refund | Both stay unchanged |
| Switch to a higher price | Positive difference above settled gross | Both stay unchanged |
| Upgrade tier | Review the quoted difference | Keep used calls and current expiry |
| Renew early or after expiry | Full renewal quote | Fresh allowance and 14 days after successful payment |

For **Confirm RA switch**, compare used calls, target allowance, expiry and amount due. A lower allowance must exceed calls already used. If the quote changes, review it again. A pending optional difference preserves eligible current access. An expired quote requires a new selection. Initial unpaid access stays inactive.

Example with illustrative prices: ₹1,000 settled → ₹800 → ₹1,200 leaves ₹200 due. A 10% coupon on that difference saves ₹20. Total paid is ₹1,180 against ₹1,200 gross.

When exhausted, use **Upgrade or renew** to review available options. Check which published leaves remain active after payment. A change of analyst removes previous entry permissions. [Existing positions](../imc/ra-execution.md) require their original account and broker connection.
