---
title: 'Wilms tumour (kidney cancer in children)'
license: nci-text
diagram:
  summary: 'Surgery, chemotherapy and when radiation is added.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Wilms tumour' }]
  specialties: [Oncology, Paediatrics]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-wilms/a]
    both: [nci-wilms/f]
    v: [nci-wilms/f]
    rem: [nci-wilms/b, nci-wilms/c, nci-wilms/d]
    sur: [nci-wilms/c]
    pre: [nci-wilms/d]
    tis: [nci-wilms/c]
    c: [nci-wilms/c]
    r: [nci-wilms/c, nci-wilms/d]
    far: [nci-wilms/e]
    lung: [nci-wilms/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Wilms tumour (kidney cancer in children)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lump in a child's belly:<br/>ultrasound, CT or MRI"] --> both{"Both kidneys?"}
  both -->|yes| v["Chemotherapy, look again after 6–12<br/>weeks, save what can be saved"]
  both -->|no| rem{"Can it be removed<br/>completely?"}
  rem -->|yes| sur["Remove kidney<br/>and nodes"]
  rem -->|no| pre["Chemotherapy first,<br/>or surgery and radiation"]
  sur --> tis{"Favourable tissue,<br/>stage I or II?"}
  tis -->|yes| c["Chemotherapy"]
  tis -->|no| r["Chemotherapy and<br/>radiation"]
  pre --> r
  r --> far{"Lungs or other<br/>organs?"}
  far -->|yes| lung["Treat them<br/>as well"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Do not press on the belly again and again (general knowledge).
