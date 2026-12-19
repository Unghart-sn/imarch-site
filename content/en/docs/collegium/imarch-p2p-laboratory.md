---
title: "P2P Laboratory — Local Node Messenger"
date: 2026-12-18
draft: false
tags: ["p2p", "autobase", "collegium", "work-passport", "lot-card"]
translationKey: "imarch-p2p-laboratory"
description: "Working page of the local P2P node: lot registry cards, collegium messenger and work-passport exchange over ws://127.0.0.1:8889."
---

This page wires the Hugo side to the local P2P node **imarch-p2p-bridge**
(`ws://127.0.0.1:8889`). Nothing is sent anywhere until you join a room and
invite a peer — everything below runs against your own machine.

## Lot registry

Cards are generated from `data/lots.yaml`. A new lot is added with
`add-lot.ps1`, which also computes SHA-256 of every artifact and can bind them
into the node vault layout `vault/lots/<lot_id>/<date>_<node_marker>/`.

The reference lot `RN-8888-2026-12-04-22-46` is already registered; its investment
memorandum lives at `content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md`.
Dry run against that live file (`-LotId` must be an id that is not in `data/lots.yaml` yet):

```powershell
./add-lot.ps1 -LotId RN-8889-2027-01-15-10-00 -Title "New lot" -NodeMarker chronicle-capital-01 `
  -Artifacts "content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md" -DryRun
```

Drop `-DryRun` to append the entry to `data/lots.yaml`; add `-BindVault` to copy the
artifacts into `imarch-p2p-bridge/vault/lots/<lot_id>/<date>_<node_marker>/`.

{{< lot-card >}}

## Collegium messenger

{{< p2p-messenger node="ws://127.0.0.1:8889" room="imarch:collegium:lobby:v1" >}}

## How to run

```powershell
# 1) local node (terminal A)
cd imarch-p2p-bridge
node node/index.js --port 8889 --profile ./profiles/default --vault ./vault

# 2) site (terminal B, repository root)
hugo server --bind 127.0.0.1 --port 1313
```

Then open `http://localhost:1313/en/docs/collegium/imarch-p2p-laboratory/`.

### About the `.tsr` receipt

Every artifact handed over in a work-passport gets a `.tsr` file next to it in
the vault. That file is a **local node receipt**: the sending node's Ed25519
signature over the SHA-256 digest of the artifact. It is **not** an RFC 3161
trusted timestamp and **not** an OpenTimestamps proof — an independent time
anchor is a separate, not yet implemented step.
