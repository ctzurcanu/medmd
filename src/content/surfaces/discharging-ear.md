---
title: 'An ear that keeps discharging'
license: za-ndoh
diagram:
  summary: 'Dry it, then drops; know the danger signs.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic suppurative otitis media' }, { name: 'Mastoiditis' }]
  specialties: [Otorhinolaryngology, General practice]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-ent/cs1]
    dan: [za-ent/cs3, za-ent/ma]
    ref: [za-ent/ma, za-ent/cs3]
    dm: [za-ent/ne]
    nec: [za-ent/ne]
    dry: [za-ent/cs1]
    drop: [za-ent/cs2]
    four: [za-ent/cs3]
    ent: [za-ent/cs3]
    ok: [za-ent/cs1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'An ear that keeps discharging' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: cochlea, label: Cochlea (inner ear), latin: 'cochlea', select: ['ZA:collection:Cochlea'] }
links:
  - { from: 'box:start', to: cochlea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ear discharge for<br/>over 2 weeks"] --> dan{"Swelling behind the ear, facial<br/>weakness, vomiting?"}
  dan -->|yes| ref["Hospital: ceftriaxone,<br/>scan, surgery"]
  dan -->|no| dm{"Severe pain, with diabetes or<br/>weak immune system?"}
  dm -->|yes| nec["Spreading infection:<br/>ciprofloxacin, refer"]
  dm -->|no| dry["Dry the ear with wicks<br/>several times a day"]
  dry --> drop["Ciprofloxacin or<br/>acetic acid drops"]
  drop --> four{"Dry after<br/>4 weeks?"}
  four -->|no| ent["Specialist; think of<br/>tuberculosis"]
  four -->|yes| ok["Keep water out;<br/>check hearing"]
```

Point at a box to see the recommendation behind it.

Nothing is left in the ear between moppings.
