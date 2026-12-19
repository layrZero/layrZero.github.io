# Telegram and optional AI parsing

Only the master uses **Signal sources**. Start with automatic import off. A private incoming channel is a source, while a [published leaf](./channels.md) is the destination subscribers follow. Changing a mapping does not rename a public strategy.

## Connect one source

- **Bot** — Enter the bot token in the bot form. Add the bot as an administrator of a channel you control. The channel appears after a new post.
- **Telegram account** — Enter the requested Telegram application details and phone number. Complete the login code and any additional password prompt inside the terminal. Choose only the broadcast channels you intend to monitor.

Enable the source channel and choose one published leaf beside it. Several sources can point to the same leaf. Leave an uncertain source **Unmapped**. Inspect held items in **Source inbox**. Check the intended destination before mapping a source and importing a held item. Review pending signals under their original selection.

## Test the parser

Under **OpenAI signal parser**, enter the separate provider key, select the model and save. Use **Test parser** with synthetic text. Compare the extracted symbol, exchange, direction and prices with the sample. Parsing can send message content to the configured provider. Use only content you are authorized to share.

**Parse enabled source messages automatically** controls extraction. **Import valid signals automatically** controls import. Automatic import can result in publication. Employee approval settings do not protect an unattended source. Test with a private fixture before enabling either option.

<div className="ra-diagram" role="region" aria-label="Review and import diagram" tabIndex={0}>

```mermaid
flowchart TD
  A[Telegram post] --> B{Mapped and available?}
  B -->|No| C[Hold for master review]
  B -->|Yes| D[Check parsed instruction]
  D -->|Invalid| C
  D -->|Valid| E[Manual or enabled automatic import]
  F[Manual form] --> G{Employee review required?}
  G -->|Yes| H[Master approves or rejects]
  G -->|No| I[Publish selected leaf]
  H -->|Approved| I
  E --> I
  I --> J[Check signal history]
```

</div>


If a destination becomes unavailable, pause automatic import and verify the current publication. Never copy a Telegram message, account detail or private source name into a public strategy description. Research360 belongs to Vyapar Sanket **Brands** and is separate from these sources.
