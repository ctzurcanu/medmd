---
title: "Where to provide care for multidrug-resistant TB"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When home or local clinic care is appropriate and when the team should consider hospital care."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Multidrug-resistant tuberculosis" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    start: [who-tb-treatment-2026/community]
    risk: [who-tb-treatment-2026/setting]
    safe: [who-tb-treatment-2026/setting, who-tb-treatment-2026/backup]
    assess: [who-tb-treatment-2026/setting]
    local: [who-tb-treatment-2026/community]
    support: [who-tb-treatment-2026/backup]
    backup: [who-tb-treatment-2026/backup]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Where to provide care for multidrug-resistant TB" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Multidrug-resistant TB"]
  risk{"Severe illness, high infectiousness or serious comorbidity?"}
  safe{"Can local services support safe treatment and adherence?"}
  assess["Review need for specialist or inpatient care"]
  local["Prefer local outpatient care"]
  support["Provide monitoring, infection control and social support"]
  backup["Keep hospital backup available"]
  start --> risk
  risk -->|Yes| assess
  risk -->|No| safe
  safe -->|No| assess
  safe -->|Yes| local
  local --> support
  support --> backup
```

These conditional recommendations have very low certainty. Consider patient preferences and local admission criteria. Maintain infection control and safe monitoring in every setting.
