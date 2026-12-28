---
title: 'Neuroendocrine tumour of the pancreas'
license: nci-text
diagram:
  summary: 'Slow growing, sometimes makes a hormone.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pancreatic neuroendocrine tumor' }]
  specialties: [Oncology, Gastroenterology]
  systems: [Digestive system, Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    horm: [nci-pnet/a, nci-pnet/b, nci-pnet/c, nci-pnet/d]
    gas: [nci-pnet/a]
    ins: [nci-pnet/b]
    glu: [nci-pnet/c]
    non: [nci-pnet/d]
    spr: [nci-pnet/e]
    op: [nci-pnet/a, nci-pnet/b, nci-pnet/c, nci-pnet/d]
    far: [nci-pnet/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Neuroendocrine tumour of the pancreas' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tumour in the pancreas, or signs<br/>of a hormone"] --> horm{"Which<br/>sign?"}
  horm -->|"ulcers, diarrhoea"| gas["Gastrinoma:<br/>acid blocker"]
  horm -->|low blood sugar| ins["Insulinoma:<br/>keep sugar up"]
  horm -->|"rash, diabetes, watery stool"| glu["Glucagonoma or VIPoma:<br/>somatostatin medicine, fluids"]
  horm -->|none| non["Small and slow:<br/>may be watched"]
  gas --> spr{"Spread?"}
  ins --> spr
  glu --> spr
  non -->|"larger, or grows"| spr
  spr -->|no| op["Remove the tumour or<br/>part of the pancreas"]
  spr -->|yes| far["Somatostatin or targeted medicine, radionuclide,<br/>chemotherapy, treatment of the liver"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The match of signs is partly general knowledge. Some belong to an inherited disease (MEN1): ask about the family.
