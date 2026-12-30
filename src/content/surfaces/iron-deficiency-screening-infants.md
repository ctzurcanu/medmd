---
title: 'Screening for iron deficiency anaemia at 6 to 24 months'
license: uspstf
diagram:
  summary: 'Define the US screening population and explain why a low haemoglobin result alone cannot establish iron deficiency.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Iron deficiency anaemia' }, { name: 'Anaemia' }]
  specialties: [General practice, Paediatrics]
  systems: [Blood]
  stages: [Screening]
  patients: [Infants, Children]
  boxes:
    start: [uspstf-child-iron-2015/scope]
    high: [uspstf-child-iron-2015/scope]
    care: [uspstf-child-iron-2015/scope]
    uncertain: [uspstf-child-iron-2015/evidence]
    interpret: [uspstf-child-iron-2015/hb]
    ferritin: [uspstf-child-iron-2015/ferritin]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Screening for iron deficiency anaemia at 6 to 24 months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["US child aged 6 to 24 months"] --> high{"Symptoms, severe malnutrition,<br/>preterm birth or low birth weight?"}
  high -->|Yes| care(["Assess the specific clinical risk"])
  high -->|No| uncertain["Routine screening has<br/>an uncertain net benefit"]
  uncertain -->|If haemoglobin is low| interpret["Investigate the cause of anaemia<br/>before attributing it to iron deficiency"]
  interpret --> ferritin(["If checking ferritin, account<br/>for infection and inflammation"])
```

The statement concerns screening in US primary care. [Preventive iron programmes](../child-iron-prevention/) and [interpreting ferritin](../low-ferritin/) address separate questions.
