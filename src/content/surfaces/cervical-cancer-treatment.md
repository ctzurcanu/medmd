---
title: 'Cervical cancer: treatment by stage'
license: cc-by-4.0
diagram:
  summary: 'From a small cone to chemoradiotherapy.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cervical cancer' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [esgo-cervix-2023/mri]
    st: [esgo-cervix-2023/mri, esgo-cervix-2023/pet]
    co: [esgo-cervix-2023/cone, esgo-cervix-2023/fert]
    ra: [esgo-cervix-2023/rad]
    no: [esgo-cervix-2023/node]
    ct: [esgo-cervix-2023/ctrt]
    me: [esgo-cervix-2023/met]
    done: [esgo-cervix-2023/rad]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cervical cancer: treatment by stage' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cervical cancer: examination<br/>and MRI"] --> st{"Stage?"}
  st -->|T1a, only seen<br/>by microscope| co["Cone with clear margins, or<br/>simple hysterectomy"]
  st -->|up to 4 cm| ra["Radical<br/>hysterectomy"]
  st -->|over 4 cm or<br/>beyond the cervix| ct["Chemoradiotherapy and<br/>brachytherapy"]
  st -->|spread| me["Platinum and paclitaxel;<br/>pembrolizumab"]
  ra --> no{"Lymph nodes<br/>affected?"}
  no -->|yes| ct
  no -->|no| done["Follow-up"]
```

Point at a box to see the recommendation behind it.

Small tumours can be treated while keeping the womb. For prevention see [cervical cancer screening](../cervical-cancer-screening/).
