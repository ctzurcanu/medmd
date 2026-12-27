---
title: 'Adrenal crisis in children'
license: cc-by-nc-4.0
diagram:
  summary: 'Sick-day rules and the injection.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Adrenal insufficiency' }]
  specialties: [Endocrinology, Paediatrics, Emergency medicine]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    sev: [bsped-adrenal-2023/inj]
    inj: [bsped-adrenal-2023/inj]
    hosp: [bsped-adrenal-2023/ga]
    vom: none
    sick: [bsped-adrenal-2023/sick]
    back: [bsped-adrenal-2023/sick]
    ga: [bsped-adrenal-2023/ga, bsped-adrenal-2023/neo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Adrenal crisis in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child who takes hydrocortisone<br/>is unwell"] --> sev{"Sleepy, limp, vomiting again<br/>and again, or seizure?"}
  sev -->|yes| inj["Inject hydrocortisone now: 25 mg under<br/>1 year, 50 mg at 1–5, 100 mg from 6"]
  inj --> hosp["Ambulance: glucose, salt<br/>solution, more doses"]
  sev -->|no| vom{"Vomits<br/>the tablet?"}
  vom -->|again after repeating| inj
  vom -->|no| sick["Sick-day dose: 30 mg/m²<br/>a day in 4 doses"]
  sick --> back["Usual dose when<br/>well for a day"]
  start -->|surgery planned| ga["2 mg/kg at the start, then<br/>1 mg/kg every 6 hours"]
```

Point at a box to see the recommendation behind it.

Never wait for a test: one injection too many does no harm. Signs, ambulance care and repeating a vomited dose once are general knowledge. For adults see [adrenal insufficiency](../adrenal-insufficiency/).
