---
title: 'Alcohol: how to ask'
license: us-government-work
diagram:
  summary: 'One question, then the amount, then the signs.'
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Alcohol drinking' }, { name: 'Alcoholism' }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system, Digestive system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    one: [niaaa-core-2025/one, niaaa-core-2025/aud]
    low: none
    week: [niaaa-core-2025/week]
    crit: [niaaa-core-2025/crit]
    brief: [niaaa-core-2025/brief]
    wd: [niaaa-core-2025/treat]
    safe: [niaaa-core-2025/treat]
    treat_: [niaaa-core-2025/treat]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Alcohol: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:week', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["I ask everyone: may we<br/>talk about alcohol?"] --> one{"In the past year, ever 4 drinks (women)<br/>or 5 (men) in one day?"}
  one -->|never| low["Fine; none at all in pregnancy<br/>or with some medicines"]
  one -->|once or more| week["How many days a week?<br/>How many drinks on such a day?"]
  week --> crit["Cannot stop, craving, needs more, trouble at<br/>home or work, drives, shakes: how many of 11?"]
  crit -->|"0–1"| brief["Brief advice: the limit,<br/>the risk, a goal"]
  crit -->|2 or more| wd{"Shaking, sweating, fits<br/>when stopping?"}
  wd -->|yes| safe["Stop only with<br/>medical help"]
  wd -->|no| treat_["Medicine and<br/>counselling"]
  safe --> treat_
```

Point at a box to see the recommendation behind it.

The opening sentence, pregnancy and the signs of withdrawal are general knowledge. A drink in the United States is 14 g of alcohol.
