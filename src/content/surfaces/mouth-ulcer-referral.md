---
title: "Aphthous or herpetic mouth ulcers"
license: za-ndoh
diagram:
  summary: "Use the clinical pattern, hydration and healing time to guide referral in primary care."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Aphthous ulcers" }, { name: "Oral herpes" }]
  specialties: ["General practice", "Dentistry", "Paediatrics"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    pattern: [za-phc-2026/aphthae, za-phc-2026/oral-hsv]
    aphthous: [za-phc-2026/aphthae]
    minor: [za-phc-2026/aphthae-healing]
    healing: [za-phc-2026/aphthae-healing]
    herpes: [za-phc-2026/oral-hsv-refer]
    support: [za-phc-2026/oral-hsv]
    response: [za-phc-2026/oral-hsv-refer]
    refer: [za-phc-2026/aphthae, za-phc-2026/aphthae-healing, za-phc-2026/oral-hsv-refer]
    routine: [za-phc-2026/aphthae-healing, za-phc-2026/oral-hsv-refer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Aphthous or herpetic mouth ulcers" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: mouth, label: "Mouth", select: ["LOCAL:male:mouth"], view: front }
links:
  - { from: 'box:pattern', to: mouth, type: shown-on-body }
---

```mermaid
flowchart TD
  pattern{"Clinical diagnosis?"}
  aphthous{"Major aphthous ulcer?"}
  minor["Manage pain in minor ulcers"]
  healing{"Unhealed by day 10?"}
  herpes{"Severe oral herpes or dehydration?"}
  support["Hydration and pain relief alongside indicated treatment"]
  response{"No improvement after one week of treatment?"}
  refer["Refer for evaluation"]
  routine["No further referral trigger here"]
  pattern -->|Aphthous ulcers| aphthous
  pattern -->|Oral herpes| herpes
  aphthous -->|Yes| refer
  aphthous -->|No| minor
  minor --> healing
  healing -->|Yes| refer
  healing -->|No| routine
  herpes -->|Yes| refer
  herpes -->|No| support
  support --> response
  response -->|Yes| refer
  response -->|No| routine
```

South African primary care guidance. For a clinical diagnosis of aphthous ulcers or herpes of the lips or mouth. Major aphthae are often deep, persistent and very painful. For oral herpes, pain with eating can limit fluid intake. This guide addresses referral, with antiviral decisions made separately.
