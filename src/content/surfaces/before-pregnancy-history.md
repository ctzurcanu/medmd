---
title: 'Before a pregnancy: what to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'The best time to change something.'
  topic: Pregnancy and newborn
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Preconception care' }]
  specialties: [Obstetrics, General practice]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [figo-precon-2025/inf]
    preg: [figo-precon-2025/prev, figo-precon-2025/int_]
    dis: [figo-precon-2025/dis]
    med: [figo-precon-2025/med]
    chg: [figo-precon-2025/med]
    vac: [figo-precon-2025/sup]
    life: [figo-precon-2025/life]
    mind: [figo-precon-2025/mind]
    fam: none
    fol: [figo-precon-2025/sup]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before a pregnancy: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Would you like to be<br/>pregnant in the next year?"] --> preg["Earlier pregnancies: early birth, pressure,<br/>caesarean, losses, how long ago?"]
  preg --> dis["Diabetes, thyroid, blood pressure,<br/>epilepsy, HIV, hepatitis B?"]
  dis --> med{"Medicines that<br/>can harm?"}
  med -->|"epilepsy, blood thinner, acne"| chg["Change them before; never<br/>stop alone"]
  med -->|no| vac
  chg --> vac["Vaccines: rubella,<br/>hepatitis B"]
  vac --> life["Smoking, alcohol, drugs,<br/>weight, work"]
  life --> mind["Mood, eating disorder,<br/>violence at home"]
  mind --> fam["Inherited illness in<br/>either family?"]
  fam --> fol["Folic acid from now on;<br/>iron if lacking"]
```

Point at a box to see the recommendation behind it.

Blood pressure, violence, inherited illness and "never stop alone" are general knowledge.
