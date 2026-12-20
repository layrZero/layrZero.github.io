---
title: "Zerodha API setup for IMC"
description: "Connect Zerodha to India Market Connector. Check the Kite Connect callback and user ID, complete authorisation and verify the broker session."
---

import YouTube from '@site/src/components/YouTube';

# Zerodha

## 1. Start in Layr0 Console

1. Sign in to [Layr0 Console](https://layr0.org/console/). Open Router IMC and select your active IndianDomestic license.
2. Open [Live IMC](https://imc.layr0.org), sign in with the licensed email, verify the OTP and choose that license.
3. In **Brokers → Add Broker Credentials**, select **Zerodha**. If it is already configured, edit the saved entry. Keep this screen open.

| Hosted Live setting | Value |
| --- | --- |
| Callback URL | `https://imc.layr0.org/zerodha/callback` |
| Static IP (SEBI) | `138.2.67.17` |

Compare both values with the selected broker in IMC. If they differ, confirm the deployment before continuing. Register the hosted IP only where the broker permits this connection.

## 2. Configure the broker app

1. Sign in to [Kite Connect](https://developers.kite.trade/apps). Create or select an app linked to the intended Zerodha user ID.
2. Enter the callback in **Redirect URL**. Leave the postback field for order notifications. Configure the static IP for trading where required.
3. Save the app and copy its API key and secret. Check data and order permissions. See [Kite Connect setup](https://kite.trade/docs/connect/v3/).

## 3. Connect the account

Return to IMC and enter each value separately.

| IMC field | Value from Zerodha |
| --- | --- |
| API Key | Kite Connect app API key |
| API Secret | Matching Kite Connect API secret |

1. Use **Add another broker** to save and stay on this page, or **Update broker** when editing. Confirm the **Configured** badge.
2. Select **Continue to Broker Login**, choose Zerodha and complete login and consent on the broker’s site.
3. After the redirect, verify the session is connected. Saved credentials alone do not confirm login.
4. Open **API Keys** and generate or copy the IMC key for this broker and license. Use that key in the [Python connection check](../../python-sdk.md). Keep the broker secret out of your script.

If login expires, start a new Kite login from IMC. Never enter a request token or Kite password in API Secret.

## Video walkthrough

<YouTube id="zOK8EYgVqRw" title="Zerodha broker setup in Router IMC" />

[Watch on YouTube](https://www.youtube.com/watch?v=zOK8EYgVqRw). If the dashboard has changed, follow the current fields above.


## Check the connection

Open [IMC](https://imc.layr0.org/login) with your licensed account. Check the selected Zerodha session before trying the [read-only Python session check](../../python-sdk.md). If a different broker appears, stop and check which key you selected.
