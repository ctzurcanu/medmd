---
title: 'How much alcohol is low risk?'
license: cc-by-4.0
diagram:
  summary: 'Limits by age, pregnancy and health.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Alcohol use' }]
  specialties: [Public health, General practice]
  systems: [Nervous system, Digestive system]
  stages: [Prevention]
  patients: [Adults, Adolescents, Pregnant women]
  boxes:
    start: none
    age: [nhmrc-alcohol-2020/kid]
    kid: [nhmrc-alcohol-2020/kid]
    preg: [nhmrc-alcohol-2020/preg, nhmrc-alcohol-2020/bf]
    none: [nhmrc-alcohol-2020/preg, nhmrc-alcohol-2020/bf]
    risk: [nhmrc-alcohol-2020/gr]
    less: [nhmrc-alcohol-2020/gr]
    lim: [nhmrc-alcohol-2020/ad]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'How much alcohol is low risk?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["How much<br/>may I drink?"] --> age{"Under 18?"}
  age -->|yes| kid["No alcohol"]
  age -->|no| preg{"Pregnant, planning to be,<br/>or breastfeeding?"}
  preg -->|yes| none["No alcohol<br/>is safest"]
  preg -->|no| risk{"18–25, over 60, ill, on medicines,<br/>or dependence in<br/>the family?"}
  risk -->|yes| less["Higher risk: less, or none;<br/>ask a clinician"]
  risk -->|no| lim["At most 10 drinks a week and<br/>4 on any day; less is safer"]
```

Point at a box to see the recommendation behind it.

An Australian standard drink has 10 g of alcohol, about 100 ml of wine or 285 ml of full-strength beer. Other countries set other limits.
