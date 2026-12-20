---
title: "Dhan API setup for IMC"
description: "Connect Dhan to India Market Connector. Check DhanHQ consent login and Client ID, complete authorisation and verify the broker session."
---

# Dhan

## 1. Start in Layr0 Console

1. Sign in to [Layr0 Console](https://layr0.org/console/). Open Router IMC and select your active IndianDomestic license.
2. Open [Live IMC](https://imc.layr0.org), sign in with the licensed email, verify the OTP and choose that license.
3. In **Brokers → Add Broker Credentials**, select **Dhan**. If it is already configured, edit the saved entry. Keep this screen open.

| Hosted Live setting | Value |
| --- | --- |
| Callback URL | `https://imc.layr0.org/dhan/callback` |
| Static IP (SEBI) | `138.2.67.17` |

Compare both values with the selected broker in IMC. If they differ, confirm the deployment before continuing. Register the hosted IP only where the broker permits this connection.

## 2. Configure the broker app

1. Sign in to [Dhan Web](https://web.dhan.co/) and open DhanHQ API. Record your trading account’s Client ID.
2. Use the API key and secret workflow for a redirect-based application. Register the callback above as the redirect and configure the static IP for order access where required.
3. Save the app and copy its App ID and secret. IMC uses Dhan consent login. A daily access token cannot replace the secret.

## 3. Connect the account

Return to IMC and enter each value separately.

| IMC field | Value from Dhan |
| --- | --- |
| Client ID | Dhan account client ID |
| App ID / API Key | App ID from DhanHQ |
| API Secret | Matching app secret |

1. Use **Add another broker** to save and stay on this page, or **Update broker** when editing. Confirm the **Configured** badge.
2. Select **Continue to Broker Login**, choose Dhan and complete login and consent on the broker’s site.
3. After the redirect, verify the session is connected. Saved credentials alone do not confirm login.
4. Open **API Keys** and generate or copy the IMC key for this broker and license. Use that key in the [Python connection check](../../python-sdk.md). Keep the broker secret out of your script.

If consent fails, check the Client ID and App ID belong to the same account. Enter them in separate fields.

## Order capabilities

New centralized GTT and protected entries use [Super Orders](../../api-documentation/v1/orders-api/dhan-super-orders.md). Provide explicit Super entry intent plus TP/SL; old exit-only Dhan placement is rejected. New Forever placement is disabled; existing Forever records retain their own system identity. CNC/MTF delivery needs fresh confirmed authorization. Cancellation is not a closing sell, and a triggered exit is not a guaranteed fill.

Use [protected book v2](../../api-documentation/v1/orders-api/protected-orders.md) for non-billable execution reconciliation. Missing broker history/linkage remains unknown. Stored Super exposure can block mode changes even when a day-scoped broker book no longer lists it.


## Check the connection

Open [IMC](https://imc.layr0.org/login) with your licensed account. Check the selected Dhan session before trying the [read-only Python session check](../../python-sdk.md). If a different broker appears, stop and check which key you selected.
