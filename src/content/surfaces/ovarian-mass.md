---
title: 'A cyst or mass on the ovary'
license: cc-by-4.0
diagram:
  summary: 'Ultrasound category decides: watch, review or refer.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Adnexal mass' }, { name: 'Ovarian cyst' }]
  specialties: [Gynaecology]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Women]
  boxes:
    start: [febrasgo-adnexal-2026/acute]
    em: [febrasgo-adnexal-2026/acute]
    us: [febrasgo-adnexal-2026/us, febrasgo-adnexal-2026/rep]
    low: [febrasgo-adnexal-2026/low]
    mid: [febrasgo-adnexal-2026/four, febrasgo-adnexal-2026/mri]
    high: [febrasgo-adnexal-2026/five, febrasgo-adnexal-2026/spill]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A cyst or mass on the ovary' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:us', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Acute pain, bleeding<br/>or pregnancy?"} -->|yes| em["Emergency care: torsion, rupture,<br/>ectopic, infection"]
  start -->|no| us{"Transvaginal ultrasound:<br/>O-RADS?"}
  us -->|2 or 3| low["Low risk: usually watch<br/>with a clear plan"]
  us -->|4 or unclear| mid["Expert review;<br/>MRI if it helps"]
  us -->|5, ascites or spread| high["Gynaecological oncology<br/>before any surgery"]
  mid -->|suspicious| high
  mid -->|reassuring| low
```

Point at a box to see the recommendation behind it.

O-RADS 2 carries a cancer risk under 1%, 3 up to 10%, 4 up to 50% and 5 of 50% or more. A mass that may be malignant is not punctured or cut up inside the body.
