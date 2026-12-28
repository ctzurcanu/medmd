---
title: 'Trouble with an anaesthetic before?'
license: cc-by-4.0
diagram:
  summary: 'In you, or in your family.'
  topic: Hormones
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Anesthesia, general' }, { name: 'Malignant hyperthermia' }]
  specialties: [Anaesthesia, General practice, Surgery]
  systems: [Whole body]
  stages: [Diagnosis, Prevention]
  patients: [Adults, Children]
  boxes:
    had: [safp-preop-2021/prev]
    what: [safp-preop-2021/prev]
    kin: [safp-preop-2021/fam]
    jaw: [safp-preop-2021/joint]
    warn: [safp-preop-2021/fam]
    start: none
    paper: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Trouble with an anaesthetic before?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["An operation<br/>is planned"] --> had{"Anaesthetic<br/>before?"}
  had -->|yes| what["What went wrong? Rash or shock, vomiting,<br/>confused, tube difficult, long asleep?"]
  had -->|no| kin
  what --> kin{"Relative with high fever, long paralysis<br/>or death under anaesthesia?"}
  kin -->|yes| warn["Tell the anaesthetist now: other medicines,<br/>tests, a hospital that is prepared"]
  kin -->|no| jaw["Stiff neck or jaw, rheumatism,<br/>loose teeth, snoring?"]
  warn --> jaw
  jaw --> paper["Write it on a card and<br/>carry it with you"]
  click jaw "/diagrams/anaesthesia-history"
```

Point at a box to see the recommendation behind it.

The card, and the wording “long asleep”, are general knowledge.
