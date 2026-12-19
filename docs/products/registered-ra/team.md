# Employees and approvals

## Master admin

1. In **Settings → Employees**, enter a display name, username and employee password. Select **Add employee**. Give each person a separate account.
2. Set **Require review for employee signals** before granting access. When enabled, an employee submission waits for your decision. When disabled, a valid submission can publish immediately.
3. In the office network settings, select only the trusted office interface and an available HTTPS port. Select **Start employee access**. Share the appropriate employee sign-in URL privately. Deliver the password separately.
4. Use the office certificate instructions to establish trust on managed devices. If the address or certificate is unexpected, stop and ask the administrator to verify it.

## Employee

On the office network, open the provided link and enter your employee username and password. Choose **New signal**, select the strategy, [review the details](./signals.md) and preview the payload. Submit once and open **Signal history** to see the result. Use **Sign out** when finished.

The office portal does not provide Settings, the master’s key, source mappings or employee management. If you forget your password, ask the master to reset the employee account. Partner password recovery is a separate process.

## Review a submission

Open the pending entry in **Signal history**. Check the destination, action, side, symbol and protection. Approve once if the instruction is still valid. Otherwise reject it with a clear reason. If the destination changed, recheck the original selection before asking for a new submission.

Disable access when an employee leaves. Stop office access when the network is no longer trusted. If the portal is unreachable, confirm the master is signed in and using the same office address.
