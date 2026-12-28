---
title: 'Cancer of the nose and sinuses'
license: nci-text
diagram:
  summary: 'A blocked nose on one side that stays.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Paranasal sinus neoplasms' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Sense organs, Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-sinus/a]
    look: [nci-sinus/b]
    kind: [nci-sinus/c, nci-sinus/d, nci-sinus/e, nci-sinus/f]
    pap: [nci-sinus/f]
    early: [nci-sinus/c]
    late: [nci-sinus/d]
    sph: [nci-sinus/e]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the nose and sinuses' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: nose, label: Lining of the nose, latin: 'tunica mucosa nasi', select: ['ZA:Mucosa of nasal cavity'], view: front }
links:
  - { from: 'box:start', to: nose, type: shown-on-body }
---

```mermaid
flowchart TD
  start["One side blocked for weeks, nosebleeds,<br/>numb cheek or double vision"] --> look["ENT doctor: look inside,<br/>CT, MRI, biopsy"]
  look --> kind{"What<br/>is it?"}
  kind -->|inverting papilloma| pap["Remove it completely;<br/>it can return"]
  kind -->|cancer in sphenoid sinus| sph["Radiation, with or<br/>without chemotherapy"]
  kind -->|"cancer, stage I or II"| early["Surgery, radiation<br/>or both"]
  kind -->|"cancer, stage III or IV"| late["Surgery and radiation, or<br/>chemotherapy with radiation"]
  pap --> fu["Look inside regularly;<br/>teeth, eyes, eating"]
  sph --> fu
  early --> fu
  late --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The follow-up is general knowledge. Wood and leather dust raise the risk.
