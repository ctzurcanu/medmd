---
title: 'Missed progestogen-only pill'
license: cdc-public-domain
diagram:
  summary: 'The rule depends on the hormone in the pill.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: none
    kind: [cdc-spr-pop-2024/net, cdc-spr-pop-2024/dr1]
    late: [cdc-spr-pop-2024/net]
    okn: [cdc-spr-pop-2024/net]
    net: [cdc-spr-pop-2024/net]
    d: [cdc-spr-pop-2024/dr1, cdc-spr-pop-2024/dr2]
    d1: [cdc-spr-pop-2024/dr1]
    d2: [cdc-spr-pop-2024/dr2]
    ec: [cdc-spr-pop-2024/ec]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Missed progestogen-only pill' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Missed progestogen-<br/>only pill"] --> kind{"Which hormone?"}
  kind -->|norethindrone<br/>or norgestrel| late{"Over 3 hours<br/>late?"}
  late -->|no| okn["Take it now;<br/>nothing more"]
  late -->|yes| net["Take one now; condoms until<br/>2 days on time"]
  kind -->|drospirenone| d{"48 hours<br/>or more?"}
  d -->|no| d1["Take it now;<br/>nothing more"]
  d -->|yes| d2["Take the last missed pill;<br/>condoms for 7 days"]
  net --> ec["Unprotected sex: consider<br/>emergency contraception"]
  d2 --> ec
```

Point at a box to see the recommendation behind it.

Desogestrel, which is common in Europe, is not covered by this source.
