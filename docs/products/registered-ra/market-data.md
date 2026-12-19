# Connect Layr0 and check prices

:::warning[Known setup issue]
Some builds can reject a valid key during broker verification. The current desktop integration still needs an authenticated end-to-end check. If verification repeatedly fails, stop and contact support with the edition, version and error. Keep your key private. You cannot publish while required setup is incomplete.
:::

## Master admin setup

After partner sign-in, the master sees **Settings → Layr0 connection**. Only the master can enter, replace or disconnect a key. Employees can see eligible prices after setup.

1. In IMC, select the correct license and broker. Complete that broker’s daily login and obtain its Layr0 API key.
2. Paste the key into the single masked **Layr0 API key** field. Select **Verify and save**. The terminal chooses the server for its edition.
3. Confirm setup completes. In Settings, leave the field blank and select **Check today’s login** to recheck a saved key. Login for another broker does not satisfy this check.

![Master setup with a single empty key field and Verify and save button](/img/products/registered-ra/required-key.png)

To change brokers, verify the replacement key. A failed replacement leaves the previous saved key in place. **Disconnect** removes the saved connection and requires setup again before publishing. The terminal stores the key encrypted and never displays the saved value.

## Read a price

On **New signal**, select **Open** or **Close**, choose the exact symbol and exchange, then check **Last traded price (LTP)** below Publication. If typing a symbol manually, leave the field to finish selection. Changing the instrument clears the previous price.

- **Fetched** shows when the terminal retrieved the quote in Indian Standard Time. It does not guarantee a recent trade or an execution price.
- **Refresh** checks the selected broker’s login and requests a new quote. There is no continuous polling. Quote requests may use allowance.
- If login is missing, complete today's broker login and refresh. If the price is unavailable, check the contract, exchange and market data permission. Never substitute zero for a missing price.

Continue to [prepare a signal](./signals.md).
