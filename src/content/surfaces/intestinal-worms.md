---
title: 'Roundworm, whipworm and hookworm'
license: cdc-public-domain
diagram:
  summary: 'The drug and length for each worm.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ascariasis' }, { name: 'Trichuriasis' }, { name: 'Hookworm infection' }]
  specialties: [Infectious diseases, General practice, Paediatrics]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    preg: [cdc-sth-2024/preg]
    wait: [cdc-sth-2024/preg]
    w: [cdc-sth-2024/asc, cdc-sth-2024/whi, cdc-sth-2024/hoo]
    asc: [cdc-sth-2024/asc]
    whi: [cdc-sth-2024/whi]
    hoo: [cdc-sth-2024/hoo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Roundworm, whipworm and hookworm' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Worm eggs<br/>in the stool"] --> preg{"Pregnant?"}
  preg -->|yes| wait["Weigh risks; usually not in<br/>the first trimester"]
  preg -->|no| w{"Which worm?"}
  w -->|roundworm| asc["Albendazole or mebendazole,<br/>one dose"]
  w -->|whipworm| whi["Albendazole or mebendazole<br/>for 3 days"]
  w -->|hookworm| hoo["Albendazole or mebendazole,<br/>one dose"]
```

Point at a box to see the recommendation behind it.

Full doses and other drugs are in the recommendations. Children get the same doses; safety is less certain under 1 to 2 years.
