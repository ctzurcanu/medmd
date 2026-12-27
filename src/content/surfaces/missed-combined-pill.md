---
title: 'Missed combined pill'
license: cdc-public-domain
diagram:
  summary: 'What to do after one, two or more missed pills.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [cdc-spr-chc-2024/one, cdc-spr-chc-2024/two]
    n: [cdc-spr-chc-2024/one, cdc-spr-chc-2024/two]
    one: [cdc-spr-chc-2024/one]
    two: [cdc-spr-chc-2024/two]
    wk: [cdc-spr-chc-2024/last, cdc-spr-chc-2024/ec]
    first: [cdc-spr-chc-2024/ec]
    last: [cdc-spr-chc-2024/last]
    mid: [cdc-spr-chc-2024/two]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Missed combined pill' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Missed combined pill"] --> n{"How long since a pill<br/>should have been taken?"}
  n -->|under 48 hours| one["Take it now, go on as usual;<br/>no extra protection"]
  n -->|48 hours or more| two["Take the latest missed pill;<br/>condoms until 7 pills in a row"]
  two --> wk{"Which week<br/>of the pack?"}
  wk -->|first| first["Sex in the past 5 days:<br/>consider emergency<br/>contraception"]
  wk -->|middle| mid["Nothing more"]
  wk -->|last hormone week| last["Skip the break: start the<br/>next pack at once"]
```

Point at a box to see the recommendation behind it.

Vomiting or severe diarrhoea for 48 hours or more counts like missed pills. Emergency contraception here is not ulipristal, which can clash with the hormones of the pill.
