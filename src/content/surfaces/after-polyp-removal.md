---
title: 'After polyps are removed'
license: cc-by-nc-4.0
diagram:
  summary: 'When is the next colonoscopy?'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Colorectal polyp' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: none
    clean: none
    rep: none
    piece: [korea-polyp-2022/big]
    six: [korea-polyp-2022/big]
    many: [korea-polyp-2022/gen]
    gene: [korea-polyp-2022/gen]
    high: [korea-polyp-2022/three, korea-polyp-2022/ssl]
    three: [korea-polyp-2022/three]
    five: [korea-polyp-2022/five]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'After polyps are removed' }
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
  start["Polyps removed: how many,<br/>how large, what kind"] --> clean{"Clean bowel and all<br/>seen and removed?"}
  clean -->|no| rep["Repeat<br/>soon"]
  clean -->|yes| piece{"Large, and removed<br/>in pieces?"}
  piece -->|yes| six["About<br/>6 months"]
  piece -->|no| many{"10 or more<br/>adenomas?"}
  many -->|yes| gene["Sooner; think of an<br/>inherited kind"]
  many -->|no| high{"10 mm or more, high-grade,<br/>or several?"}
  high -->|yes| three["3 years"]
  high -->|no| five["5 years"]
```

Point at a box to see the recommendation behind it.

The numbers are for Korea; other countries wait longer after small polyps (up to 7–10 years). That, a repeat after poor cleaning and 6 months are general knowledge.
