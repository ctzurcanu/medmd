---
title: 'Getting up at night to pass urine'
license: cc-by-nc-4.0
diagram:
  summary: 'Too much urine, or a small bladder?'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Nocturia' }]
  specialties: [Urology, General practice]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    cause: none
    treat: none
    diary: [kua-nocturia-2022/poly]
    less: none
    blad: none
    risk: [kua-nocturia-2022/na, kua-nocturia-2022/mix]
    nod: [kua-nocturia-2022/na]
    desmo: [kua-nocturia-2022/desmo, kua-nocturia-2022/low]
    chk: [kua-nocturia-2022/na]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Getting up at night to pass urine' }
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
  start["Up twice or<br/>more at night"] --> cause{"Swollen legs, diabetes,<br/>sleep apnoea, late tablets?"}
  cause -->|yes| treat["Treat that; water tablet<br/>earlier in the day"]
  cause -->|no| diary{"Diary: over a third of<br/>the urine at night?"}
  diary -->|no| blad["Treat the bladder<br/>or the prostate"]
  diary -->|yes| less["Drink less<br/>in the evening"]
  less --> risk{"Over 65, low sodium,<br/>or heart failure?"}
  risk -->|yes| nod["Better not desmopressin;<br/>if used, very low dose"]
  risk -->|no| desmo["Low-dose desmopressin<br/>before bed"]
  desmo --> chk["Sodium in the first days<br/>and after a month"]
```

Point at a box to see the recommendation behind it.

Causes, the diary limit, drinking less and the sodium checks are general knowledge. Headache, nausea or confusion can mean low sodium.
