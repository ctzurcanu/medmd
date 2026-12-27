---
title: 'Lead in a child''s blood'
license: cdc-public-domain
diagram:
  summary: 'What to do at each level.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lead poisoning' }]
  specialties: [Paediatrics, General practice, Toxicology]
  systems: [Nervous system, Blood]
  stages: [Screening, Follow-up]
  patients: [Children]
  boxes:
    start: [cdc-lead-2026/conf]
    lev: [cdc-lead-2026/conf]
    a: [cdc-lead-2026/lo]
    b: [cdc-lead-2026/mid]
    c: [cdc-lead-2026/hi]
    d: [cdc-lead-2026/em]
    sym: [cdc-lead-2026/adm]
    adm: [cdc-lead-2026/adm]
    home: [cdc-lead-2026/adm, cdc-lead-2026/em]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lead in a child''s blood' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:sym', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Raised finger-prick test:<br/>confirm with blood from a vein"] --> lev{"Lead level<br/>(µg/dl)?"}
  lev -->|under 3.5| a["Advice on sources<br/>and food"]
  lev -->|3.5–19| b["Report, find the source, check iron;<br/>repeat in 1–3 months"]
  lev -->|20–44| c["Examine, inspect the home, poison<br/>centre; repeat in 2–4 weeks"]
  lev -->|45 or more| d["Urgent: X-ray, neurological<br/>examination, specialist"]
  d --> sym{"Confusion, seizures<br/>or vomiting?"}
  sym -->|yes| adm["Hospital at once"]
  sym -->|no| home["Consider hospital if the home<br/>is not free of lead"]
```

Point at a box to see the recommendation behind it.

Each level includes the actions of the levels below it.
