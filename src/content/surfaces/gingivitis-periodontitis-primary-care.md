---
title: "Bleeding gums and suspected periodontitis"
license: za-ndoh
diagram:
  summary: "Recognise uncomplicated gingivitis, loss of tooth support and signs of necrotising gum infection."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Gingivitis" }, { name: "Periodontitis" }]
  specialties: ["Dentistry", "General practice"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    start: [za-phc-2026/gum-inflammation]
    necrosis: [za-phc-2026/gum-necrosis]
    disease: [za-phc-2026/gum-necrosis]
    loose: [za-phc-2026/gum-support]
    periodontitis: [za-phc-2026/gum-support]
    refer: [za-phc-2026/gum-support, za-phc-2026/gum-necrosis]
    gingivitis: [za-phc-2026/gum-inflammation]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bleeding gums and suspected periodontitis" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gums, label: "Gums", select: ["ZA:Gingiva"], view: front }
      - { id: teeth, label: "Teeth", select: ["ZA:collection:Teeth"], view: front }
links:
  - { from: 'box:start', to: gums, type: shown-on-body }
  - { from: 'box:loose', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Inflamed or bleeding gums"]
  necrosis{"Severe pain with gum necrosis or sloughing?"}
  disease["Assess underlying disease and begin treatment before transfer"]
  loose{"Loose teeth or loss of supporting bone?"}
  periodontitis["Suspect periodontitis and advise oral hygiene"]
  refer["Refer for dental treatment"]
  gingivitis["If uncomplicated gingivitis, support twice-daily brushing and daily flossing"]
  start --> necrosis
  necrosis -->|Yes| disease
  disease --> refer
  necrosis -->|No| loose
  loose -->|Yes| periodontitis
  periodontitis --> refer
  loose -->|No| gingivitis
```

South African primary care guidance. Gingival inflammation can progress to destruction of the bone supporting the teeth. Acute tissue loss with intense pain and bad breath warrants assessment for necrotising disease and associated illness, including HIV.
