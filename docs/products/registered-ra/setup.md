# Install and sign in

## Download Registered RA for Windows

1. Open [Layr0 Console Getting Started](https://layr0.org/console/getting-started).
2. In **Select Product**, choose the Registered RA (RA Log) entry when it is listed.
3. In **Select Market**, choose the market listed for that release.
4. Use **All Filters** to narrow the results to the Windows release for your edition if that filter is offered.
5. Check the release name, edition and version, then select **Download** beside it.

If Registered RA is missing from **Select Product**, or the selected release has no **Download** link, ask your Layr0 contact for the approved installer for your edition.

## Install and activate

Use an active Trader Central partner account. Employees should request the [office sign-in link](./team.md) from their master admin. A customer license alone does not activate the desktop.

1. Run the downloaded Windows installer. For a manual upgrade, finish pending work, close the terminal and install the same edition in its existing location. [Full removal deletes local records](./history.md).
2. Start **ManualSignals Registered RA**. Check the edition under the logo and version at the bottom of the sidebar.
3. Enter the partner’s Trader Central email and password. Select **Verify partner**. Confirm the displayed partner name and code before continuing.
4. Complete the [required Layr0 connection](./market-data.md). Keep the desktop signed in while employees use the office portal.

Once update details are configured for your edition, the terminal checks on startup and while it is open. Open **Settings → Application updates** to see the status when a newer release is found. See the [upgrade steps](./history.md#update-without-losing-data).

## Check your setup

<div className="ra-diagram" role="region" aria-label="Partner setup diagram" tabIndex={0}>

```mermaid
flowchart TD
  A[Start Windows terminal] --> B{Active partner verified?}
  B -->|No| C[Check account or reset password]
  C --> B
  B -->|Yes| D{Verified key saved?}
  D -->|No| E[Master opens Settings]
  E --> F[Verify and save key]
  F --> D
  D -->|Yes| G[Check published channels]
```

</div>


Partner verification establishes who owns the terminal. Key verification unlocks the signal controls. Daily broker login is a separate check before fetching a price.

## Recover a forgotten password

Select **Forgot password?** beside **Verify partner**. The popup identifies your edition and its Trader Central site. Select **Open Trader Central**, enter the registered email there, and follow the link sent to that inbox. Return to the same edition and sign in with the new password.

![Partner recovery popup in the Windows terminal for a sample account](/img/products/registered-ra/reset-live.png)

If no email arrives, check the edition, registered address and spam folder before requesting a new link. Never forward a reset link. Office employee passwords are [managed separately](./team.md).

## End a session

Select **Logout** below Settings before another partner uses the computer. This ends the desktop session and closes employee access. Check the partner identity again after signing in. Logout preserves local data. Use [full uninstall](./history.md) when retiring the installation.
