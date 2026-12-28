---
title: "Unhealthy alcohol use: screening"
license: uspstf
diagram:
  summary: "How adults are asked about alcohol, and what follows a positive answer."
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Alcohol drinking }, { name: Alcohol-related disorders }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system, Digestive system]
  stages: [Screening, Treatment]
  patients: [Adults, Adolescents, Pregnant women]
  boxes:
    start: none
    age: [uspstf-alcohol-2018/adults, uspstf-alcohol-2018/teens]
    unsure: [uspstf-alcohol-2018/teens]
    short: [uspstf-alcohol-2018/adults, uspstf-alcohol-2018/tools]
    pos: [uspstf-alcohol-2018/tools]
    again: [uspstf-alcohol-2018/tools]
    full: [uspstf-alcohol-2018/tools]
    risky: [uspstf-alcohol-2018/adults]
    brief: [uspstf-alcohol-2018/adults]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Unhealthy alcohol use: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", latin: "hepar", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:brief', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person of 12 or older"]
  age{"18 or older?"}
  unsure(["Evidence insufficient: clinical judgement"])
  short["AUDIT-C or single question"]
  pos{"Positive?"}
  again(["Ask again by judgement: best interval unknown"])
  full["Longer assessment, such as AUDIT"]
  risky{"Risky or hazardous drinking?"}
  brief(["Brief behavioural counselling"])
  start --> age
  age -->|"no"| unsure
  age -->|"yes"| short
  short --> pos
  pos -->|"no"| again
  pos -->|"yes"| full
  full --> risky
  risky -->|"no"| again
  risky -->|"yes"| brief
```
