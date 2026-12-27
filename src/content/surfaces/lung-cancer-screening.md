---
title: "Lung cancer: screening"
license: uspstf
diagram:
  summary: "Who has a yearly low-dose CT, and when it stops."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Lung neoplasms }]
  specialties: [General practice, Pulmonology, Oncology, Radiology]
  systems: [Respiratory system]
  stages: [Screening]
  patients: [Adults, Older adults]
  boxes:
    start: none
    age: [uspstf-lung-2021/screen]
    pack: [uspstf-lung-2021/screen]
    now: [uspstf-lung-2021/screen, uspstf-lung-2021/stop]
    fit: [uspstf-lung-2021/stop]
    no: [uspstf-lung-2021/screen, uspstf-lung-2021/stop]
    scan: [uspstf-lung-2021/screen]
    sus: [uspstf-lung-2021/nodules]
    manage: [uspstf-lung-2021/nodules]
    next: [uspstf-lung-2021/screen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Lung cancer: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:scan', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult without symptoms of lung cancer"]
  age{"50 to 80 years old?"}
  pack{"20 pack-years or more?"}
  now{"Smokes, or stopped within 15 years?"}
  fit{"Healthy enough and willing to have lung surgery?"}
  no(["No screening"])
  scan["Low-dose CT"]
  sus{"Suspicious finding by Lung-RADS?"}
  manage(["Follow Lung-RADS"])
  next(["Repeat in one year"])
  start --> age
  age -->|"no"| no
  age -->|"yes"| pack
  pack -->|"no"| no
  pack -->|"yes"| now
  now -->|"no"| no
  now -->|"yes"| fit
  fit -->|"no"| no
  fit -->|"yes"| scan
  scan --> sus
  sus -->|"yes"| manage
  sus -->|"no"| next
```

People who smoke are also offered help to stop: see the diagram on tobacco.
