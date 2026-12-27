---
title: 'Contact with meningococcal disease'
license: ogl-3.0
diagram:
  summary: 'Antibiotics and vaccine for close contacts.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Meningococcal infection' }, { name: 'Meningitis' }]
  specialties: [Infectious diseases, Public health]
  systems: [Nervous system, Immune system]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: [ukhsa-mening-2025/def]
    close: [ukhsa-mening-2025/con]
    no: [ukhsa-mening-2025/con]
    res: [ukhsa-mening-2025/cip, ukhsa-mening-2025/rif]
    cip: [ukhsa-mening-2025/cip, ukhsa-mening-2025/time]
    rif: [ukhsa-mening-2025/rif, ukhsa-mening-2025/time]
    grp: [ukhsa-mening-2025/vac]
    vac: [ukhsa-mening-2025/vac]
    adv: [ukhsa-mening-2025/vac]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with meningococcal disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Confirmed or probable<br/>meningococcal disease"] --> close{"Household-type contact in the<br/>7 days before, or airway<br/>droplets?"}
  close -->|no| no["No antibiotics; explain<br/>the warning signs"]
  close -->|yes| res{"Resistance to ciprofloxacin<br/>likely?"}
  res -->|no| cip["Ciprofloxacin, one dose,<br/>within 24 hours"]
  res -->|yes| rif["Rifampicin<br/>for 2 days"]
  cip --> grp{"Group A, C, W or Y<br/>confirmed?"}
  rif --> grp
  grp -->|yes| vac["MenACWY vaccine"]
  grp -->|no| adv["No vaccine after<br/>a single case"]
```

Point at a box to see the recommendation behind it.

Recent travel to the Middle East or Asia makes resistance more likely. Contacts at special risk, such as people without a spleen, are vaccinated for their own sake.
