---
title: "Depression in adults: screening"
license: uspstf
diagram:
  summary: "How adults are screened for depression, and what follows a positive screen."
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Depressive disorder }, { name: Suicide }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Adults, Older adults, Pregnant women]
  boxes:
    start: [uspstf-depression-adults-2023/depression]
    tool: [uspstf-depression-adults-2023/depression, uspstf-depression-adults-2023/tools]
    pos: [uspstf-depression-adults-2023/tools]
    again: [uspstf-depression-adults-2023/tools]
    assess: [uspstf-depression-adults-2023/positive]
    dep: [uspstf-depression-adults-2023/positive]
    care: [uspstf-depression-adults-2023/positive]
    suicide: [uspstf-depression-adults-2023/suicide]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Depression in adults: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Any adult, also in pregnancy, after birth and at 65 or older"]
  tool["Questionnaire: PHQ, CES-D, Geriatric Depression Scale or Edinburgh scale"]
  pos{"Screen positive?"}
  again(["Screen again by judgement: best interval unknown"])
  assess["Confirm diagnosis, severity and other conditions"]
  dep{"Depression confirmed?"}
  care(["Psychotherapy or medication"])
  suicide(["Screening everyone for suicide risk: evidence insufficient, clinical judgement"])
  start --> tool
  start --> suicide
  tool --> pos
  pos -->|"no"| again
  pos -->|"yes"| assess
  assess --> dep
  dep -->|"yes"| care
  dep -->|"no"| again
```

**Suicide risk.** The missing evidence is about screening everyone. A person who shows signs of risk needs an assessment at once.
