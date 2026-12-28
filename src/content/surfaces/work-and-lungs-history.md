---
title: 'Cough or short of breath: what is your work?'
license: cc-by-4.0
diagram:
  summary: 'One in six cases of asthma and COPD comes from work.'
  topic: Lungs and breathing
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Occupational diseases' }, { name: 'Lung diseases' }]
  specialties: [Pulmonology, Occupational medicine]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [rcp-occlung-2025/ask]
    week: [rcp-occlung-2025/week]
    sh: [rcp-occlung-2025/short]
    j: [rcp-occlung-2025/job]
    lg: [rcp-occlung-2025/long]
    a: [rcp-occlung-2025/asb]
    oth: [rcp-occlung-2025/ask]
    ref: [rcp-occlung-2025/ref]
    talk: [rcp-occlung-2025/work]
    sil: [rcp-occlung-2025/long]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cough or short of breath: what is your work?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:sh', to: lungs, type: shown-on-body }
  - { from: 'box:a', to: lungs, type: shown-on-body }
  - { from: 'box:sil', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cough, wheeze or<br/>short of breath"] --> week{"Better on days off<br/>and holidays?"}
  week -->|yes| sh["Asthma from work, or allergic<br/>inflammation of the lung"]
  sh --> j["Flour, animals, spray paint, glues,<br/>wood dust, hair dyes, latex?"]
  week -->|no| lg{"Earlier jobs, even 10–30<br/>years ago?"}
  lg -->|"plumber, carpenter, building, ships"| a["Asbestos"]
  lg -->|"stone, mine, sand"| sil["Silica dust"]
  lg -->|none| oth["Other causes; write<br/>the jobs down"]
  j --> ref["Specialist early, before the<br/>patient leaves the job"]
  a --> ref
  sil --> ref
  ref --> talk["Stay in the job or not:<br/>talk about both sides"]
```

Point at a box to see the recommendation behind it.

Mines and sand as jobs, and seeing the specialist before leaving the job, are general knowledge.
