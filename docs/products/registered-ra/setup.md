# Install and sign in

## Before installation

Use an active Trader Central partner account. Employees should request the [office sign-in link](./team.md) from their master admin. A customer license alone does not activate the desktop.

1. Obtain the approved Windows installer from your Layr0 contact or authenticated distribution channel. Confirm the edition and version before running it. If you cannot verify the source, stop and contact support.
2. For an upgrade, finish pending work, close the terminal and run the installer for the **same edition** in its existing location. Avoid uninstalling first. [Full removal deletes local records](./history.md).
3. Start **ManualSignals Registered RA**. Check the edition under the logo and version at the bottom of the sidebar.
4. Enter the partner’s Trader Central email and password. Select **Verify partner**. Confirm the displayed partner name and code before continuing.
5. Complete the [required Layr0 connection](./market-data.md). Keep the desktop signed in while employees use the office portal.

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
