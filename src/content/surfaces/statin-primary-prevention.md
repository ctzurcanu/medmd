---
title: "Statins: preventing a first cardiovascular event"
license: uspstf
diagram:
  summary: "Who is offered a statin before any cardiovascular disease."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Cardiovascular diseases }, { name: Dyslipidemias }]
  specialties: [General practice, Cardiology]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Adults, Older adults]
  boxes:
    start: none
    ex: [uspstf-statin-2022/excluded]
    other: [uspstf-statin-2022/excluded]
    age: [uspstf-statin-2022/older]
    unsure: [uspstf-statin-2022/older]
    fac: [uspstf-statin-2022/factors]
    no: [uspstf-statin-2022/factors]
    risk: [uspstf-statin-2022/factors, uspstf-statin-2022/prescribe, uspstf-statin-2022/offer]
    give: [uspstf-statin-2022/prescribe, uspstf-statin-2022/dose]
    offer: [uspstf-statin-2022/offer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Statins: preventing a first cardiovascular event" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: "Heart", latin: "cor", select: ["TA98HEART:male:whole"] }
links:
  - { from: 'box:risk', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult of 40 or older"]
  ex{"Cardiovascular disease, LDL over 190 mg/dL, or familial hypercholesterolaemia?"}
  other(["Outside this recommendation: own treatment plan"])
  age{"75 or younger?"}
  unsure(["76 or older: evidence insufficient, clinical judgement"])
  fac{"Dyslipidaemia, diabetes, hypertension or smoking?"}
  no(["No statin on this ground"])
  risk{"10-year risk?"}
  give(["10% or more: prescribe, usually moderate intensity"])
  offer(["7.5% to under 10%: offer selectively"])
  start --> ex
  ex -->|"yes"| other
  ex -->|"no"| age
  age -->|"no"| unsure
  age -->|"yes"| fac
  fac -->|"no"| no
  fac -->|"yes"| risk
  risk -->|"high"| give
  risk -->|"middle"| offer
  risk -->|"under 7.5%"| no
```
