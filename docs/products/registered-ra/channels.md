# Publish a strategy

## Build the public tree

In Trader Central, open **Configurable Topics** in the partner account. Check the partner identity first. Draft edits remain private until published.

1. Add a top-level group, such as *Sample strategies*. Add *Intraday* beneath it.
2. Add *Opening Range* and *Index Breakout* as separate final topics. A topic below the top level with no children is a **leaf**. Give each strategy a clear name and algorithm description.
3. Select Opening Range and attach it to **Equity**. Attach Index Breakout to **Index F&O**. Only leaves have the attachment control. If you add children to a former leaf, review each final attachment before publishing.
4. Check the order and spelling, then publish. In the terminal open **Published channels → Refresh published channels**. Verify the published revision, path and destination before sending.

White rows identify top groups, blue rows identify intermediate groups and teal rows identify leaves in the updated editor. Use the tree indentation and attachment control to confirm each role.

![Sample Published channels screen showing the revision and refresh control](/img/products/registered-ra/topic-mapping.png)

## What a subscriber sees

<div className="ra-diagram" role="region" aria-label="Main topic filtering diagram" tabIndex={0}>

```mermaid
flowchart TD
  A[Search: Partners] --> B[Sample strategies]
  B --> C[Intraday]
  C --> D[Opening Range: Equity]
  C --> E[Index Breakout: Index F&O]
  F[Configure Equity: Partners] --> G[Sample strategies]
  G --> H[Intraday]
  H --> I[Opening Range: Equity]
```

</div>


Search shows both strategies. **Configure Equity** keeps the path to Opening Range and hides Index Breakout. A group with no matching leaves drops out. [See the subscriber steps](../vyapar-sanket/subscribe-to-a-research-channel.md).

## Rename or retire

Rename the existing leaf to preserve its identity and subscribers. Recreating a deleted leaf with the same spelling can create a different destination. Publish the revision and refresh both views. Archived destinations cannot receive new subscriptions. Pause affected imports, check [private mappings](./sources.md) and review pending submissions before choosing another strategy.
