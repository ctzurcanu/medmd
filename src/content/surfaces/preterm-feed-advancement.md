---
title: "Advancing cup and tube feeds in hospital"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How gestational age and exclusions from feeding trials affect the plan."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Low birth weight"}, {"name": "Infant nutrition"}]
  specialties: [Neonatology, Nutrition]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Newborns]
  boxes:
    age: [who-preterm-2022/A.7]
    schedule: [who-preterm-2022/A.7]
    plan: [who-preterm-2022/A.7]
    route: [who-preterm-2022/A.8]
    special: [who-preterm-2022/A.8]
    review: [who-preterm-2022/A.8]
    review2: [who-preterm-2022/A.8]
    inc: [who-preterm-2022/A.8]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Advancing cup and tube feeds in hospital" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:route', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  age{"Born before 34 weeks?"}
  age -->|Yes| schedule["Discuss scheduled feeds with parents<br/>until hospital discharge"]
  age -->|No| plan["No preferred schedule established<br/>for this gestational age"]
  schedule --> route{"Feeding by cup or tube?"}
  plan --> route
  route -->|No| review["The volume rule does not apply<br/>to direct breastfeeding"]
  route -->|Yes| special{"Birth asphyxia or<br/>a congenital anomaly?"}
  special -->|Yes| review2["Individualise advancement<br/>Trials excluded these infants"]
  special -->|No| inc["Discuss increasing daily feeds<br/>by up to 30 mL/kg per day"]
```

This pathway covers babies born before 37 weeks or weighing less than 2.5 kg at birth. The number is an upper limit on the **daily increment**, not a target volume for one feed. The schedule recommendation applies only during hospital care.
