---
title: 'Systematic TB screening where nutrition is poor'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When TB prevalence and structural barriers support considering targeted screening.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Tuberculosis' }, { name: 'Malnutrition' }]
  specialties: [Infectious diseases, Nutrition]
  systems: [Whole body]
  stages: [Screening]
  patients: [Children, Adults]
  boxes:
    start: [who-tb-comorbidities-2025/N8, who-tb-comorbidities-2025/N9]
    care: [who-tb-comorbidities-2025/N8]
    rate: [who-tb-comorbidities-2025/N8]
    screen: [who-tb-comorbidities-2025/N8]
    social: [who-tb-comorbidities-2025/N9]
    other: [who-tb-comorbidities-2025/N8, who-tb-comorbidities-2025/N9]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Systematic TB screening where nutrition is poor' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Planning systematic TB screening"] --> care{"Undernourished people<br/>seeking or receiving care?"}
  care -->|yes| rate{"General population<br/>TB prevalence at least<br/>100 per 100 000?"}
  rate -->|yes| screen(["Consider systematic<br/>TB disease screening"])
  care -->|no| social{"Structural risks and<br/>limited access to care?"}
  rate -->|no or unknown| social
  social -->|yes| screen
  social -->|no| other(["Check other screening indications"])
```

These are programme options. A person with TB symptoms needs diagnostic assessment regardless of population prevalence. Structural risks include homelessness, displacement or living in an isolated community with limited access to health care.
