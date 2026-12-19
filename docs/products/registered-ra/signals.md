# Prepare an OPEN or CLOSE

Open **New signal**. Under **Publication**, select a published leaf. Check the full path, especially if two groups have similar names. If the list is empty, [check the published revision](./channels.md).

## OPEN

1. Choose **Open**. Select the exact symbol, contract and exchange. Check the LTP panel and fetch time.
2. Select the side and order type. Enter an order price for Limit or SL. Enter a trigger for SL or SL-M. Market orders do not require an order price.
3. Enter positive take-profit and stop-loss values. For a buy, the target belongs above the entry and the stop below it. Reverse those relationships for a sell. Use at most two effective decimal places for order prices.
4. Select **Preview payload**. Compare the action, exchange, side, selected channel, trigger and protection with the intended instruction. Review again after any change.

![OPEN form with sample RELIANCE selection and a simulated price below Publication](/img/products/registered-ra/imc-open.png)

## CLOSE

Choose **Close**. Locate the original OPEN in [Signal history](./history.md) first. Match its channel, symbol, contract and exchange. Select **Sell** to close a long or **Buy** to close a short. Enter a positive exit reference price. The closing instruction uses Market. The reference price is for context and cannot guarantee the fill.

![CLOSE form with a simulated TCS price and a separate exit reference field](/img/products/registered-ra/imc-close.png)

The images show separate instruments to illustrate the controls. They are not a matched trade. If the original position is ambiguous, pause and reconcile before sending.

## Submit once

Select **Submit for review** when approval is required. Otherwise **Send signal** can publish immediately to subscribers. Check the resulting history entry before trying again. For uncertain delivery, use the original entry’s retry action. A fresh form creates a new instruction.

See [employee approval](./team.md) and [how IMC handles an existing position](../imc/ra-execution.md).
