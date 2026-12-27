---
title: 'Sarcoidosis of the lungs'
license: cc-by-nc-4.0
diagram:
  summary: 'Diagnosis, first tests and treatment steps.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sarcoidosis' }]
  specialties: [Pulmonology]
  systems: [Respiratory system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    typ: [ats-sarcoid-2020/typ]
    bx: [ats-sarcoid-2020/ebus]
    chk: [ats-sarcoid-2020/eye, ats-sarcoid-2020/lab]
    sy: [sarcoid-delphi-2020/no]
    w: [sarcoid-delphi-2020/no]
    pr: [sarcoid-delphi-2020/pre]
    ok: [sarcoid-delphi-2020/res, sarcoid-delphi-2020/low]
    mt: [sarcoid-delphi-2020/mtx]
    go: [sarcoid-delphi-2020/low]
    inf: [sarcoid-delphi-2020/inf]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sarcoidosis of the lungs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:chk', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Swollen lymph nodes in the chest,<br/>cough or tiredness"] --> typ{"Typical picture, such as<br/>Löfgren syndrome?"}
  typ -->|no| bx["Sample through the airways<br/>with ultrasound"]
  typ -->|yes| chk["Eyes, calcium, kidneys,<br/>liver, blood"]
  bx --> chk
  chk --> sy{"Symptoms, or<br/>lungs worse?"}
  sy -->|no| w["Watch"]
  sy -->|yes| pr["Prednisone<br/>20–40 mg"]
  pr --> ok{"Good at 3–6 months with<br/>10 mg or less?"}
  ok -->|yes| go["Slowly stop"]
  ok -->|no| mt["Add methotrexate"]
  mt -->|not enough| inf["Infliximab"]
```

Point at a box to see the recommendation behind it.

Tuberculosis and lymphoma can look the same. Heart or brain involvement needs treatment at once.
