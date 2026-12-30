---
title: 'Visual acuity screening from age 65'
license: uspstf
diagram:
  summary: 'Distinguish a routine eye chart check from assessment of sight loss or an existing eye condition.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Impaired visual acuity' }, { name: 'Vision loss' }]
  specialties: [General practice, Ophthalmology]
  systems: [Sense organs]
  stages: [Screening]
  patients: [Older adults]
  boxes:
    start: [uspstf-visual-acuity-2022/scope]
    vision: [uspstf-visual-acuity-2022/clinical]
    assess: none
    prior: [uspstf-visual-acuity-2022/clinical]
    manage: [uspstf-visual-acuity-2022/clinical]
    evidence: [uspstf-visual-acuity-2022/screen]
    limits: [uspstf-visual-acuity-2022/chart]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Visual acuity screening from age 65' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:vision', to: eyes, type: shown-on-body }
  - { from: 'box:evidence', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Primary care visit at age 65 or older"] --> vision{"Vision change or request<br/>for help with sight?"}
  vision -->|Yes| assess(["Assess the eye problem and urgency"])
  vision -->|No| prior{"Known reduced acuity or<br/>vision loss from another condition?"}
  prior -->|Yes| manage(["Continue condition-specific care"])
  prior -->|No| evidence["Uncertain benefit of routine<br/>visual acuity screening"]
  evidence -->|If using an eye chart| limits(["An acuity score alone cannot<br/>identify the cause of sight loss"])
  click assess "/diagrams/eye-problem-first-questions"
```

The statement concerns a routine acuity check in primary care. [Diabetic eye assessment](../diabetes-eye-check/) has a separate purpose.
