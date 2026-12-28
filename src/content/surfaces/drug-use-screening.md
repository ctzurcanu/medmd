---
title: "Unhealthy drug use: screening"
license: uspstf
diagram:
  summary: "When adults are asked about drug use, and what follows."
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Substance-related disorders }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    age: [uspstf-drugs-2020/adults, uspstf-drugs-2020/teens]
    unsure: [uspstf-drugs-2020/teens]
    care: [uspstf-drugs-2020/adults]
    no: [uspstf-drugs-2020/adults]
    ask: [uspstf-drugs-2020/adults, uspstf-drugs-2020/tools]
    pos: [uspstf-drugs-2020/tools]
    again: [uspstf-drugs-2020/tools]
    assess: [uspstf-drugs-2020/positive]
    plan: [uspstf-drugs-2020/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Unhealthy drug use: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person without a known drug use disorder"]
  age{"18 or older?"}
  unsure(["Evidence insufficient: clinical judgement"])
  care{"Diagnosis, treatment and care available or by referral?"}
  no(["Do not screen until care can be offered"])
  ask["Ask: NIDA Quick Screen, ASSIST or TAPS"]
  pos{"Positive?"}
  again(["Ask again by judgement"])
  assess["Diagnostic assessment"]
  plan(["Treatment or referral; check infections, alcohol, tobacco, mental health, pain"])
  start --> age
  age -->|"no"| unsure
  age -->|"yes"| care
  care -->|"no"| no
  care -->|"yes"| ask
  ask --> pos
  pos -->|"no"| again
  pos -->|"yes"| assess
  assess --> plan
```
