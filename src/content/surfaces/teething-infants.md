---
title: "Teething or illness in an infant"
license: za-ndoh
diagram:
  summary: "Separate local gum discomfort from symptoms that require medical assessment."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Teething" }]
  specialties: ["Paediatrics", "Dentistry"]
  systems: ["Digestive system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Infants"]
  boxes:
    start: [za-phc-2026/teeth-assess]
    sick: [za-phc-2026/teeth-assess]
    assess: [za-phc-2026/teeth-assess]
    local: [za-phc-2026/teeth-refer]
    refer: [za-phc-2026/teeth-refer]
    treat: [za-phc-2026/teeth-assess]
    comfort: [za-phc-2026/teeth-relief]
    avoid: [za-phc-2026/teeth-relief]
    safety: [za-phc-2026/teeth-refer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Teething or illness in an infant" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gums, label: "Gums", select: ["ZA:Gingiva"], view: front }
      - { id: teeth, label: "Teeth", select: ["ZA:collection:Teeth"], view: front }
links:
  - { from: 'box:start', to: gums, type: shown-on-body }
  - { from: 'box:comfort', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Infant with suspected teething"]
  sick{"Distress, high fever, diarrhoea or other systemic illness?"}
  assess["Investigate another cause"]
  local{"Can primary care manage the illness?"}
  refer["Refer for further care"]
  treat["Address the identified illness"]
  comfort["Gentle gum massage or cool teething ring with choking precautions"]
  avoid["Avoid local oral anaesthetics"]
  safety["Seek medical advice for new systemic symptoms"]
  start --> sick
  sick -->|Yes| assess
  assess --> local
  local -->|No| refer
  local -->|Yes| treat
  sick -->|No| comfort
  comfort --> avoid
  avoid --> safety
```

South African primary care guidance. Tender gums, chewing, drooling and unsettled sleep can accompany teething. High fever or diarrhoea needs another explanation. Ask caregivers to seek medical care if the infant becomes generally unwell.
