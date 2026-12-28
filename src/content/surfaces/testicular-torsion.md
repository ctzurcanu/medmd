---
title: 'Sudden pain in the testicle'
license: cc-by-4.0
diagram:
  summary: 'Six hours to save it.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Spermatic cord torsion' }]
  specialties: [Urology, Emergency medicine]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents, Men]
  boxes:
    start: [siams-2026/tor]
    hours: [siams-2026/tor]
    op: [siams-2026/tor]
    find: [siams-2026/tor]
    fix: [siams-2026/tor]
    rem: [siams-2026/tor]
    other: none
    inf: [siams-2026/orch]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden pain in the testicle' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sudden strong pain in one testicle, often<br/>with vomiting; also as belly pain"] --> hours{"High, hard, very tender,<br/>or any doubt?"}
  hours -->|yes| op["Surgery now; do not wait<br/>for an ultrasound"]
  hours -->|"no: slow, fever, burning urine"| inf["Inflammation: urine test,<br/>anti-inflammatory, antibiotic"]
  op --> find{"Does it<br/>recover?"}
  find -->|yes| fix["Turn back<br/>and fix it"]
  find -->|no| rem["Remove it"]
  fix --> other["Always fix the<br/>other side too"]
  rem --> other
  inf -->|not better in 2 days| hours
```

Point at a box to see the recommendation behind it.

The first signs, the six hours, not waiting for ultrasound and the antibiotic are general knowledge.
