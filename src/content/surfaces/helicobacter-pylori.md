---
title: 'Helicobacter pylori infection'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Testing, 14 days of treatment and checking that it worked.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Helicobacter pylori infection' }, { name: 'Dyspepsia' }]
  specialties: [Gastroenterology, General practice]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    al: [ptge-hpylori-2023/old, ptge-hpylori-2023/young]
    scope: [ptge-hpylori-2023/old]
    test: [ptge-hpylori-2023/test, ptge-hpylori-2023/stop, ptge-hpylori-2023/young]
    pos: none
    other: none
    first: [ptge-hpylori-2023/first, ptge-hpylori-2023/allergy]
    check: [ptge-hpylori-2023/check]
    done: [ptge-hpylori-2023/check]
    second: [ptge-hpylori-2023/second]
    third: [ptge-hpylori-2023/rescue]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Helicobacter pylori infection' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:scope', to: stomach, type: shown-on-body }
  - { from: 'box:first', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Dyspepsia"] --> al{"Alarm symptoms,<br/>or over 45?"}
  al -->|yes| scope["Gastroscopy<br/>with a test"]
  al -->|no| test["Stool antigen or<br/>breath test"]
  scope --> pos{"H. pylori<br/>found?"}
  test --> pos
  pos -->|no| other["Look for<br/>other causes"]
  pos -->|yes| first["Quadruple therapy with<br/>bismuth for 14 days"]
  first --> check{"Gone, 4 weeks or<br/>more later?"}
  check -->|yes| done["Treatment<br/>complete"]
  check -->|no| second["Second line, by resistance<br/>and earlier antibiotics"]
  second -->|fails too| third["High-dose dual therapy, rifabutin<br/>or bismuth with other<br/>antibiotics"]
```

Point at a box to see the recommendation behind it.

Written for Poland, where clarithromycin resistance is above 15%. Choices can differ where resistance is lower. Check for success after every treatment.
