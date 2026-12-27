---
title: 'Constipation in children'
license: cc-by-4.0
diagram:
  summary: 'Clearing, maintenance and when it does not work.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Constipation' }]
  specialties: [Paediatrics, General practice]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [espghan-constipation-2026/edu, espghan-constipation-2026/life]
    imp: [espghan-constipation-2026/dis]
    dis: [espghan-constipation-2026/dis]
    peg: [espghan-constipation-2026/peg, espghan-constipation-2026/noen]
    ok: none
    go: [espghan-constipation-2026/peg]
    alt: [espghan-constipation-2026/alt, espghan-constipation-2026/pt]
    ref: [espghan-constipation-2026/ref, espghan-constipation-2026/lin, espghan-constipation-2026/spec]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Constipation in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Functional constipation: explain,<br/>toilet training, normal diet"] --> imp{"Faecal<br/>impaction?"}
  imp -->|yes| dis["High-dose polyethylene<br/>glycol or enemas"]
  imp -->|no| peg["Polyethylene glycol<br/>every day"]
  dis --> peg
  peg --> ok{"Working?"}
  ok -->|yes| go["Continue"]
  ok -->|no| alt["Another laxative; pelvic<br/>floor physiotherapy"]
  alt -->|two laxatives, 3 months| ref["Specialist: linaclotide,<br/>irrigation, other options"]
```

Point at a box to see the recommendation behind it.

Routine enemas are not added to daily laxatives.
