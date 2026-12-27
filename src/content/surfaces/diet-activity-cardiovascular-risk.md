---
title: "Diet and activity counselling at cardiovascular risk"
license: uspstf
diagram:
  summary: "Which adults are offered counselling on diet and activity, and how much of it."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Cardiovascular diseases }, { name: Dyslipidemias }, { name: Metabolic syndrome }]
  specialties: [General practice, Cardiology, Nutrition]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: none
    risk: [uspstf-diet-cvd-2020/risk]
    no: [uspstf-diet-cvd-2020/risk]
    here: [uspstf-diet-cvd-2020/counsel]
    give: [uspstf-diet-cvd-2020/counsel]
    refer: [uspstf-diet-cvd-2020/counsel]
    dose: [uspstf-diet-cvd-2020/dose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Diet and activity counselling at cardiovascular risk" }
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
  start["Adult without cardiovascular disease"]
  risk{"Raised blood pressure, dyslipidaemia, metabolic syndrome, or 10-year risk of 7.5% or more?"}
  no(["Outside this recommendation"])
  here{"Counselling available in the practice?"}
  give["Offer counselling on diet and activity"]
  refer["Refer to a programme"]
  dose(["About 12 contacts, 6 hours in all, over 6 to 18 months"])
  start --> risk
  risk -->|"no"| no
  risk -->|"yes"| here
  here -->|"yes"| give
  here -->|"no"| refer
  give --> dose
  refer --> dose
```
