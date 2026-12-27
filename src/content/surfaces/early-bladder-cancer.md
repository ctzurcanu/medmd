---
title: 'Early bladder cancer'
license: cc-by-4.0
diagram:
  summary: 'Not in the muscle: what follows the first operation.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bladder cancer' }]
  specialties: [Urology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [bladder-china-2021/tur]
    dose: [bladder-china-2021/one]
    two: [bladder-china-2021/two]
    re: [bladder-china-2021/two]
    risk: [bladder-china-2021/low, bladder-china-2021/bcg, bladder-china-2021/rc]
    lo: [bladder-china-2021/low]
    bc: [bladder-china-2021/bcg]
    rc: [bladder-china-2021/rc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Early bladder cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tumour removed through<br/>the urethra"] --> dose["Chemotherapy into the bladder<br/>within 24 hours"]
  dose --> two{"Incomplete, no muscle in<br/>sample, T1 or high grade?"}
  two -->|yes| re["Remove again after<br/>4–6 weeks"]
  two -->|no| risk{"Risk?"}
  re --> risk
  risk -->|low| lo["Only check-ups"]
  risk -->|intermediate, high| bc["BCG into the bladder,<br/>with maintenance"]
  risk -->|highest| rc["Remove the bladder"]
  bc -->|fails| rc
```

Point at a box to see the recommendation behind it.

Check-ups by camera go on for years.
