---
title: 'Autism screening and questionnaire follow-up'
license: uspstf
diagram:
  summary: 'How evidence for screening toddlers without concerns differs from assessment after an M-CHAT follow-up interview.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Autism spectrum disorder' }]
  specialties: [General practice, Paediatrics]
  systems: [Nervous system]
  stages: [Screening, Follow-up]
  patients: [Children]
  boxes:
    start: [uspstf-autism-2016/scope]
    worry: [uspstf-autism-2016/scope]
    assess: none
    evidence: [uspstf-autism-2016/uncertain]
    form: [uspstf-autism-2016/screen]
    interview: [uspstf-autism-2016/screen]
    refer: [uspstf-autism-2016/refer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Autism screening and questionnaire follow-up' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child aged 18 to 30 months"] --> worry{"Caregiver or clinician<br/>already concerned?"}
  worry -->|Yes| assess(["Assess developmental concerns"])
  worry -->|No| evidence["Evidence insufficient to advise<br/>for or against universal screening"]
  evidence -->|If using M-CHAT| form["Interpret the parent questionnaire<br/>using its scoring instructions"]
  form -->|Interview indicated| interview["Complete the follow-up interview"]
  interview -->|Positive| refer(["Arrange a full autism assessment"])
  click assess "/diagrams/early-signs-autism"
```

A questionnaire cannot establish a diagnosis. Follow the version-specific scoring instructions, including any indication for direct referral. Do not delay assessment of a child who has lost skills.
