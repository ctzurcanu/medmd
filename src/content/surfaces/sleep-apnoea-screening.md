---
title: 'Obstructive sleep apnoea screening in adults'
license: uspstf
diagram:
  summary: 'Determine whether the person is seeking help for symptoms or being offered a screening questionnaire during routine care.'
  topic: 'Lungs and breathing'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Obstructive sleep apnoea' }]
  specialties: [General practice, Sleep medicine]
  systems: [Respiratory system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-osa-2022/scope]
    context: [uspstf-osa-2022/scope]
    separate: [uspstf-osa-2022/scope]
    question: [uspstf-osa-2022/symptoms]
    assess: none
    routine: [uspstf-osa-2022/scope]
    evidence: [uspstf-osa-2022/uncertain]
    judge: [uspstf-osa-2022/tools]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Obstructive sleep apnoea screening in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult aged 18 or older"] --> context{"Pregnancy, occupational assessment<br/>or acute illness that may<br/>trigger sleep apnoea?"}
  context -->|Yes| separate(["Outside routine screening guidance"])
  context -->|No| question{"Seeking care for snoring, breathing<br/>pauses or daytime sleepiness?"}
  question -->|Yes| assess(["Evaluate suspected sleep apnoea"])
  question -->|No| routine["No concerns reported, including<br/>possible unrecognised symptoms"]
  routine --> evidence["Overall benefit of screening unclear"]
  evidence --> judge(["Use clinical judgement before<br/>offering a questionnaire"])
  click assess "/diagrams/sleep-apnoea"
```

The evidence gap includes people who have not recognised their symptoms. A questionnaire alone cannot confirm a diagnosis. See [questions about snoring and daytime sleepiness](../snoring-sleepy-history/).
