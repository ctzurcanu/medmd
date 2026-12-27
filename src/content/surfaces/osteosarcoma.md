---
title: 'Osteosarcoma: bone cancer in young people'
license: nci-text
diagram:
  summary: 'Bone pain that does not leave.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Osteosarcoma' }]
  specialties: [Oncology, Paediatrics, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [nci-osteosarcoma/a]
    xray: [nci-osteosarcoma/b]
    bio: [nci-osteosarcoma/b]
    spr: [nci-osteosarcoma/c, nci-osteosarcoma/d]
    chemo: [nci-osteosarcoma/c]
    op: [nci-osteosarcoma/c]
    lung: [nci-osteosarcoma/d]
    rel: [nci-osteosarcoma/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Osteosarcoma: bone cancer in young people' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:start', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Bone pain or swelling that stays,<br/>limp, or a break without reason"] --> xray["X-ray, then MRI"]
  xray --> bio["Biopsy in the centre that<br/>will do the surgery"]
  bio --> spr{"Spread?"}
  spr -->|no| chemo["Chemotherapy"]
  chemo --> op["Remove the tumour,<br/>then chemotherapy again"]
  spr -->|lungs or bones| lung["Chemotherapy; remove the tumour<br/>and the spots"]
  op -->|it returns| rel["Surgery, chemotherapy<br/>or radiation"]
  lung -->|it returns| rel
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Where the biopsy is done is general knowledge.
