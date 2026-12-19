# History, updates and recovery

Open **Signal history** and expand the original entry. Match the instrument, action, destination and time before deciding what to do.

| State | Next action |
| --- | --- |
| Pending review | Wait for the master. Do not submit a duplicate. |
| Rejected | Read the reason. Correct the instruction before making a new submission. |
| Queued or sending | Refresh history and wait for the current attempt. |
| Failed | Check whether publication partially succeeded. Use Retry on the same record when offered. Ask the master if approval is required. |
| Sent | Check subscriber eligibility and the order record separately. Sending does not establish delivery or a fill. |

## Update without losing data

Check the version in the sidebar, then open **Settings → Application updates → Check for updates**. If release details are pending, ask for the approved installer. Finish outstanding submissions and upgrade the same edition in place. After restart, check the partner, settings, private mappings and a recent history entry before resuming imports.

## Remove or reinstall

:::danger[Full uninstall deletes local data]
A full uninstall removes the edition’s local configuration, credentials, employee records, mappings, drafts and pending approvals. Resolve pending work before removal. Use Logout to end a session without removing the installation.
:::

After reinstalling, sign in with the intended partner account. Published history downloads progressively for that partner. A paused restore can be retried by signing in again. Recreate local settings and office access separately. Never reconstruct missing local entries by resending old signals.

Use the broker’s records and [IMC reconciliation](../imc/ra-execution.md) to verify existing positions before sending another CLOSE.
