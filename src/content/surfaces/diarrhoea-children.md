---
title: "Diarrhoea in children: treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Rehydration, zinc, and when antibiotics are used."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Diarrhea }, { name: Dehydration }, { name: Dysentery }]
  specialties: [Paediatrics, General practice]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    blood: [who-children-2024/blood]
    abx: [who-children-2024/blood]
    dry: [who-children-2024/ors]
    ors: [who-children-2024/ors]
    zinc: [who-children-2024/zinc, who-children-2024/zinc-dose]
    acute: [who-children-2024/no-abx]
    noabx: [who-children-2024/no-abx]
    pers: [who-children-2024/zinc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Diarrhoea in children: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: "Small intestine", latin: "intestinum tenue", select: ["ZA:Duodenum", "ZA:Jejunum", "LOCAL:male:small_intestine_illium"], view: front }
links:
  - { from: 'box:zinc', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child up to 10 with diarrhoea"]
  blood{"Blood in the stools?"}
  abx(["Antibiotic"])
  dry{"Dehydrated?"}
  ors["Low-osmolarity oral rehydration solution"]
  zinc["Zinc 5 mg a day for up to 14 days"]
  acute{"Acute watery diarrhoea?"}
  noabx(["No antibiotics, no probiotics"])
  pers(["Persistent: no recommendation on antibiotics"])
  start --> blood
  blood -->|"yes"| abx
  blood -->|"no"| dry
  dry -->|"yes"| ors
  dry -->|"no"| zinc
  ors --> zinc
  zinc --> acute
  acute -->|"yes"| noabx
  acute -->|"no"| pers
```

Severe dehydration needs urgent care by vein. It is not part of the recommendations read here.
