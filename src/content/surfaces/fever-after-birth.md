---
title: 'Fever after giving birth'
license: za-ndoh
diagram:
  summary: 'Womb infection until shown otherwise.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Puerperal sepsis' }]
  specialties: [Obstetrics]
  systems: [Reproductive system, Immune system]
  stages: [Treatment]
  patients: [Postpartum women]
  boxes:
    start: none
    rx: [za-obs/s1]
    em: [za-obs/s2]
    b: [za-obs/s3]
    ref: [za-obs/s3]
    po: [za-obs/s1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever after giving birth' }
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
  start["Fever after birth: belly pain,<br/>bad-smelling discharge?"] --> rx["Amoxicillin/clavulanic acid<br/>by vein"]
  rx --> em["Remains in the womb? Empty it;<br/>prevent clots"]
  em --> b{"Better after<br/>48 hours?"}
  b -->|no, or shock| ref["Refer; surgery<br/>may be needed"]
  b -->|yes| po["Tablets after 24 hours<br/>without fever"]
```

Point at a box to see the recommendation behind it.

Look also at breasts, wound, urine, lungs and legs.
