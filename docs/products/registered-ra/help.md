# Troubleshoot Registered RA

| Symptom | Check first | Next step |
| --- | --- | --- |
| Verify partner fails | Confirm edition and active partner identity. | Use [Forgot password](./setup.md) for the correct site. Employees use the office link. |
| Only Settings and Logout appear | Required setup is incomplete. | The master verifies the [Layr0 key](./market-data.md). Escalate repeated verification errors. |
| No LTP | Check daily login for the exact broker, then the exchange and contract. | Refresh once. Record the error and time if it persists. |
| Channel list is empty | Check the partner code and published revision. | Publish the draft, then refresh [Published channels](./channels.md). |
| Search shows more than Configure | Configure filters by main topic. | Check the leaf’s attachment and the selected parent. |
| Source stays in the inbox | Check the mapping, parsed fields and current leaf. | Pause automatic import and review the item privately. |
| Employee cannot connect | Check the desktop session, office network and certificate. | Ask the master for the current HTTPS link. |
| Sent but no order appears | Check leaf access, payment, allocation, broker login and mode. | Follow the [execution checks](../imc/ra-execution.md) before retrying. |
| History looks incomplete | Check the account and restore progress. | Only published history can return after full removal. |

When asking for help, include the version, edition, action and approximate time with time zone. Mask personal details in screenshots and exclude login codes, credentials and private source material.
