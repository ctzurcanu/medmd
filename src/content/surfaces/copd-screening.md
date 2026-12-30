---
title: 'Screening for chronic obstructive pulmonary disease'
license: uspstf
diagram:
  summary: 'Distinguish routine COPD screening from assessment of cough, sputum, breathlessness or particular occupational risks.'
  topic: 'Lungs and breathing'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Chronic obstructive pulmonary disease' }]
  specialties: [General practice, Pulmonology]
  systems: [Respiratory system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-copd-2022/scope]
    symptoms: [uspstf-copd-2022/scope]
    assess: [uspstf-copd-2022/scope]
    high: [uspstf-copd-2022/risk]
    separate: [uspstf-copd-2022/risk]
    avoid: [uspstf-copd-2022/avoid]
    smoking: [uspstf-copd-2022/prevent]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Screening for chronic obstructive pulmonary disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:symptoms', to: lungs, type: shown-on-body }
  - { from: 'box:avoid', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult considering a COPD test"] --> symptoms{"Chronic cough, sputum,<br/>wheeze or breathlessness?"}
  symptoms -->|Yes| assess(["Investigate respiratory symptoms"])
  symptoms -->|No| high{"Alpha-1 antitrypsin deficiency<br/>or very high occupational risk?"}
  high -->|Yes| separate(["Use risk-specific assessment"])
  high -->|No| avoid["Do not routinely screen for COPD"]
  avoid --> smoking(["Support avoiding tobacco<br/>or help with quitting"])
  click smoking "/diagrams/tobacco-cessation"
```

Smoking history increases COPD risk. In the absence of respiratory symptoms or the special exposures described above, smoking alone does not justify routine screening.
