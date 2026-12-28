---
title: "Partner violence and caregiver abuse: screening"
license: uspstf
diagram:
  summary: "Who is asked about violence, and which help follows."
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Intimate partner violence }, { name: Elder abuse }]
  specialties: [General practice, Obstetrics, Emergency medicine]
  systems: [Whole body]
  stages: [Screening]
  patients: [Women, Pregnant women, Older adults]
  boxes:
    start: none
    who: [uspstf-ipv-2025/women, uspstf-ipv-2025/older]
    unsure: [uspstf-ipv-2025/older]
    ask: [uspstf-ipv-2025/women, uspstf-ipv-2025/tools]
    pos: [uspstf-ipv-2025/tools]
    again: [uspstf-ipv-2025/tools]
    eval: [uspstf-ipv-2025/positive]
    help: [uspstf-ipv-2025/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Partner violence and caregiver abuse: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult without signs of abuse"]
  who{"Woman of reproductive age, or older or vulnerable adult?"}
  unsure(["Older or vulnerable adult: evidence insufficient, clinical judgement"])
  ask["Brief questionnaire: HARK, HITS or WAST"]
  pos{"Positive?"}
  again(["Ask again by judgement: best interval unknown"])
  eval["Evaluate the situation"]
  help(["Provide or refer to support with several components, ongoing"])
  start --> who
  who -->|"older or vulnerable"| unsure
  who -->|"reproductive age"| ask
  ask --> pos
  pos -->|"no"| again
  pos -->|"yes"| eval
  eval --> help
```
