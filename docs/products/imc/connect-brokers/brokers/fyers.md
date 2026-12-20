---
title: "FYERS API setup for IMC"
description: "Connect FYERS to India Market Connector. Check the full App ID and trading permissions, complete authorisation and verify the broker session."
---

import YouTube from '@site/src/components/YouTube';

# Fyers

## 1. Start in Layr0 Console

1. Sign in to [Layr0 Console](https://layr0.org/console/). Open Router IMC and select your active IndianDomestic license.
2. Open [Live IMC](https://imc.layr0.org), sign in with the licensed email, verify the OTP and choose that license.
3. In **Brokers → Add Broker Credentials**, select **Fyers**. If it is already configured, edit the saved entry. Keep this screen open.

| Hosted Live setting | Value |
| --- | --- |
| Callback URL | `https://imc.layr0.org/fyers/callback` |
| Static IP (SEBI) | `138.2.67.17` |

Compare both values with the selected broker in IMC. If they differ, confirm the deployment before continuing. Register the hosted IP only where the broker permits this connection.

## 2. Configure the broker app

1. On FYERS Web select **More → Trading tools → API Dashboard → My apps**. For orders, activate the trading app. A non-trading app only supports reads.
2. Enter the callback as the Redirect URL and register the static IP in the trading app settings. Complete activation.
3. Copy the complete App ID, including its suffix, and Secret Key. See the [FYERS setup guide](https://support.fyers.in/portal/en/kb/articles/how-to-get-started-with-fyers-api-a-step-by-step-guide).

## 3. Connect the account

Return to IMC and enter each value separately.

| IMC field | Value from Fyers |
| --- | --- |
| API Key | FYERS App ID including its suffix |
| API Secret | Secret Key from that app |

1. Use **Add another broker** to save and stay on this page, or **Update broker** when editing. Confirm the **Configured** badge.
2. Select **Continue to Broker Login**, choose Fyers and complete login and consent on the broker’s site.
3. After the redirect, verify the session is connected. Saved credentials alone do not confirm login.
4. Open **API Keys** and generate or copy the IMC key for this broker and license. Use that key in the [Python connection check](../../python-sdk.md). Keep the broker secret out of your script.

If reads work but orders are refused, check trading app activation, permissions and the registered IP.

## Video walkthrough

<YouTube id="6AX6DnkHp4o" title="Fyers broker setup in Router IMC" />

[Watch on YouTube](https://www.youtube.com/watch?v=6AX6DnkHp4o). If the dashboard has changed, follow the current fields above.


## Check the connection

Open [IMC](https://imc.layr0.org/login) with your licensed account. Check the selected FYERS session before trying the [read-only Python session check](../../python-sdk.md). If a different broker appears, stop and check which key you selected.
