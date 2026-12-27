---
title: 'Allergic rhinitis (hay fever)'
license: cc-by-4.0
diagram:
  summary: 'Choosing between nasal sprays, tablets and eye drops.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Allergic rhinitis' }, { name: 'Allergic conjunctivitis' }]
  specialties: [Allergology, General practice, Otorhinolaryngology]
  systems: [Respiratory system, Sense organs]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    pref: [aria-nasal-2024/any, aria-nasal-2024/incs, aria-oral-2025/incs]
    spray: [aria-nasal-2024/any, aria-nasal-2024/incs, aria-oral-2025/incs]
    tab: [aria-oral-2025/oah, aria-oral-2025/second, aria-oral-2025/either]
    a: [aria-nasal-2024/combo]
    combo: [aria-nasal-2024/combo]
    keep: [aria-nasal-2024/any]
    eye: [aria-oral-2025/eye, aria-oral-2025/mast]
    avoid: [aria-nasal-2024/dec, aria-oral-2025/ltra]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Allergic rhinitis (hay fever)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: nose, label: Lining of the nose, latin: 'tunica mucosa nasi', select: ['ZA:Mucosa of nasal cavity'], view: front }
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:spray', to: nose, type: shown-on-body }
  - { from: 'box:combo', to: nose, type: shown-on-body }
  - { from: 'box:eye', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Allergic rhinitis"] --> pref{"Nasal spray<br/>acceptable?"}
  pref -->|yes| spray["Corticosteroid<br/>nasal spray"]
  pref -->|no| tab["Second-generation<br/>antihistamine tablet"]
  spray --> a{"Enough?"}
  tab --> a
  a -->|yes| keep["Continue"]
  a -->|no| combo["Spray combining corticosteroid<br/>and antihistamine"]
  start --> eye["Eyes need very fast relief:<br/>antihistamine drops"]
  start --> avoid["Avoid montelukast, and<br/>decongestant sprays<br/>beyond 5 days"]
```

Point at a box to see the recommendation behind it.

The guideline compares treatments in pairs. The order shown here is put together from those comparisons and is not a figure in the guideline. The combination can also be a first choice when one medicine alone is unlikely to be enough. Decongestant sprays are not for children, older people or pregnancy.
