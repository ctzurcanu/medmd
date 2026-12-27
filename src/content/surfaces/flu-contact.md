---
title: 'Contact with flu in people at risk'
license: ogl-3.0
diagram:
  summary: 'When to give an antiviral to prevent flu.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Influenza' }]
  specialties: [Infectious diseases, General practice]
  systems: [Respiratory system]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: none
    risk: [ukhsa-flu-2026/risk]
    no: [ukhsa-flu-2026/no]
    prot: [ukhsa-flu-2026/when]
    ok: [ukhsa-flu-2026/when]
    time: [ukhsa-flu-2026/os, ukhsa-flu-2026/late]
    spec: [ukhsa-flu-2026/late]
    os: [ukhsa-flu-2026/os]
    za: [ukhsa-flu-2026/za, ukhsa-flu-2026/res]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with flu in people at risk' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Contact with flu,<br/>no symptoms"] --> risk{"In a risk group?"}
  risk -->|no| no["No antiviral"]
  risk -->|yes| prot{"Well protected by this<br/>season's vaccine?"}
  prot -->|yes| ok["No antiviral"]
  prot -->|no| time{"Within 48 hours?"}
  time -->|no| spec["Specialist<br/>advice"]
  time -->|yes| os["Oseltamivir once a day<br/>for 10 days"]
  os -->|not suitable, or<br/>resistant strain| za["Inhaled zanamivir<br/>for 10 days"]
```

Point at a box to see the recommendation behind it.

Treatment of people who are ill is in [flu: antiviral treatment](../flu-treatment/).
