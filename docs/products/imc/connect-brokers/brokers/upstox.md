---
title: "Upstox API setup for IMC"
description: "Connect Upstox to India Market Connector. Check the redirect URL in Developer Apps, complete authorisation and verify the broker session."
---

import YouTube from '@site/src/components/YouTube';

# Upstox

## 1. Start in Layr0 Console

1. Sign in to [Layr0 Console](https://layr0.org/console/). Open Router IMC and select your active IndianDomestic license.
2. Open [Live IMC](https://imc.layr0.org), sign in with the licensed email, verify the OTP and choose that license.
3. In **Brokers → Add Broker Credentials**, select **Upstox**. If it is already configured, edit the saved entry. Keep this screen open.

| Hosted Live setting | Value |
| --- | --- |
| Callback URL | `https://imc.layr0.org/upstox/callback` |
| Static IP (SEBI) | `138.2.67.17` |

Compare both values with the selected broker in IMC. If they differ, confirm the deployment before continuing. Register the hosted IP only where the broker permits this connection.

## 2. Configure the broker app

1. Sign in to [Upstox Developer Apps](https://account.upstox.com/developer/apps). Create an app or open the app you want to connect.
2. Enter the callback in **Redirect URL**. Keep the webhook field separate. Register the static IP where requested for trading access.
3. Save the app, complete any approval and copy its API key and secret. See [Upstox authentication](https://upstox.com/developer/api-documentation/authentication/).

## 3. Connect the account

Return to IMC and enter each value separately.

| IMC field | Value from Upstox |
| --- | --- |
| API Key | Upstox app API key (client ID) |
| API Secret | API secret from that app |

1. Use **Add another broker** to save and stay on this page, or **Update broker** when editing. Confirm the **Configured** badge.
2. Select **Continue to Broker Login**, choose Upstox and complete login and consent on the broker’s site.
3. After the redirect, verify the session is connected. Saved credentials alone do not confirm login.
4. Open **API Keys** and generate or copy the IMC key for this broker and license. Use that key in the [Python connection check](../../python-sdk.md). Keep the broker secret out of your script.

For a redirect error, check the scheme, spelling and trailing slash against the exact saved URL. Confirm the key belongs to the same app.

## Video walkthrough

<YouTube id="-tfhSbrqRQ0" title="Upstox broker setup in Router IMC" />

[Watch on YouTube](https://www.youtube.com/watch?v=-tfhSbrqRQ0). If the dashboard has changed, follow the current fields above.


## Check the connection

Open [IMC](https://imc.layr0.org/login) with your licensed account. Check the selected Upstox session before trying the [read-only Python session check](../../python-sdk.md). If a different broker appears, stop and check which key you selected.
