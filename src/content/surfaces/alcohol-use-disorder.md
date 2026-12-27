---
title: 'Alcohol use disorder: staying off'
license: us-public-domain
diagram:
  summary: 'Medicines and talking treatments after stopping.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Alcohol use disorder' }]
  specialties: [Addiction medicine, Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sev: [va-sud-2021/a1, va-sud-2021/brief]
    br: [va-sud-2021/brief]
    med: [va-sud-2021/a1, va-sud-2021/apsy]
    ok: [va-sud-2021/a1]
    two: [va-sud-2021/a2, va-sud-2021/a3]
    keep: [va-sud-2021/peer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Alcohol use disorder: staying off' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Unhealthy drinking"] --> sev{"Alcohol use<br/>disorder?"}
  sev -->|no| br["One brief talk<br/>about risks"]
  sev -->|yes| med["Naltrexone or topiramate if moderate<br/>or severe; talking treatment"]
  med --> ok{"Works and<br/>suits?"}
  ok -->|no| two["Acamprosate or disulfiram;<br/>then gabapentin"]
  ok -->|yes| keep["Peer support and<br/>follow-up"]
  two --> keep
```

Point at a box to see the recommendation behind it.

Stopping suddenly can be dangerous: see [alcohol withdrawal](../alcohol-withdrawal/).
