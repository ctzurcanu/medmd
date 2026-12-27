---
title: 'Neuroendocrine tumour of the gut'
license: nci-text
diagram:
  summary: 'Small ones by endoscope, spread ones with hormone injections.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neuroendocrine tumour' }, { name: 'Carcinoid syndrome' }]
  specialties: [Oncology, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-gi-net/a]
    syn: [nci-gi-net/a]
    oct: [nci-gi-net/e]
    spr: none
    far: [nci-gi-net/f]
    size: [nci-gi-net/c, nci-gi-net/d]
    small: [nci-gi-net/c, nci-gi-net/d]
    big: [nci-gi-net/b, nci-gi-net/c, nci-gi-net/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Neuroendocrine tumour of the gut' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Neuroendocrine tumour found"] --> syn{"Flushing, diarrhoea<br/>or wheeze?"}
  syn -->|yes| oct["Octreotide or lanreotide;<br/>avoid what sets it off"]
  syn -->|no| spr{"Spread?"}
  oct --> spr
  spr -->|yes| far["Surgery, hormone injections, radio-<br/>active medicine, liver treatment"]
  spr -->|no| size{"Under 1 cm, in stomach,<br/>duodenum or rectum?"}
  size -->|yes| small["Remove through<br/>the endoscope"]
  size -->|"larger, or appendix<br/>or small bowel"| big["Surgery"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. For rectal tumours of 1–2 cm the best way is not clear.
