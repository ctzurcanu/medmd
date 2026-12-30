---
title: "Oral thrush in primary care"
license: za-ndoh
diagram:
  summary: "Review factors that encourage candidiasis, identify possible oesophageal involvement and arrange follow-up."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Oral candidiasis" }]
  specialties: ["General practice", "Dentistry", "Paediatrics"]
  systems: ["Digestive system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    start: [za-phc-2026/thrush-check]
    review: [za-phc-2026/thrush-check]
    swallow: [za-phc-2026/thrush-swallow]
    systemic: [za-phc-2026/thrush-swallow]
    local: [za-phc-2026/thrush-care]
    response: [za-phc-2026/thrush-refer]
    refer: [za-phc-2026/thrush-refer]
    care: [za-phc-2026/thrush-care]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Oral thrush in primary care" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: mouth, label: "Mouth", select: ["LOCAL:male:mouth"], view: front }
      - { id: tongue, label: "Tongue", select: ["TA98TONGUE:male:whole"], view: front }
links:
  - { from: 'box:start', to: mouth, type: shown-on-body }
  - { from: 'box:local', to: tongue, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected oral thrush"]
  review["Review medicines, underlying illness and denture fit"]
  swallow{"HIV and painful or difficult swallowing?"}
  systemic["Assess for oesophageal disease requiring systemic treatment"]
  local["For uncomplicated oral thrush, improve oral care and give nystatin"]
  response{"Improving?"}
  refer["Refer for assessment"]
  care["Continue oral care and address predisposing factors"]
  start --> review
  review --> swallow
  swallow -->|Yes| systemic
  swallow -->|No| local
  local --> response
  response -->|No| refer
  response -->|Yes| care
```

South African primary care guidance. Painful creamy patches on the tongue or cheek lining that wipe away suggest oral thrush. Check recent antibiotics, inhaled or systemic corticosteroids, diabetes, immune suppression and poorly fitting dentures.
