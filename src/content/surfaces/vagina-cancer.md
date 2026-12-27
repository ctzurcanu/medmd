---
title: 'Cancer of the vagina'
license: nci-text
diagram:
  summary: 'From precancer to radiation.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vaginal cancer' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: none
    st: none
    pre: [nci-vagina/a]
    one: [nci-vagina/b]
    two: [nci-vagina/c]
    ivb: [nci-vagina/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the vagina' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Bleeding or abnormal test:<br/>biopsy of the vagina"] --> st{"Precancer,<br/>or stage?"}
  st -->|precancer| pre["Laser, local removal<br/>or cream"]
  st -->|I| one["Radiation, or<br/>surgery"]
  st -->|II to IVA| two["Radiation with<br/>chemotherapy"]
  st -->|IVB| ivb["Radiation for relief,<br/>perhaps chemotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
