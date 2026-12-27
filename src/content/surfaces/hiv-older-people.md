---
title: 'HIV after the age of 50'
license: cc-by-4.0
diagram:
  summary: 'A yearly check beyond the virus.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'HIV infection' }]
  specialties: [Infectious diseases, Geriatrics]
  systems: [Immune system]
  stages: [Follow-up]
  patients: [Older people, Adults]
  boxes:
    start: none
    vir: none
    adh: none
    med: [sahcs-older-2026/med, sahcs-older-2026/kid]
    year: [sahcs-older-2026/year]
    find: [sahcs-older-2026/wt]
    act: [sahcs-older-2026/wt]
    mem: [sahcs-older-2026/cog]
    cogt: [sahcs-older-2026/cog]
    nxt: [sahcs-older-2026/year]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'HIV after the age of 50' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["HIV, aged 50<br/>or more"] --> vir{"Virus<br/>suppressed?"}
  vir -->|no| adh["Help with taking tablets;<br/>resistance test"]
  vir -->|yes| med["Go through all medicines;<br/>kidneys with tenofovir"]
  adh --> med
  med --> year["Yearly: falls, weight, lipids,<br/>pressure, mood, cancer tests"]
  year --> find{"Fall, or weight<br/>down by 10%?"}
  find -->|yes| act["Look for the cause; food,<br/>exercise, tuberculosis test"]
  find -->|no| mem{"Complaints about<br/>memory?"}
  act --> mem
  mem -->|yes| cogt["Memory<br/>test"]
  mem -->|no| nxt["Again in<br/>a year"]
```

Point at a box to see the recommendation behind it.

Help with tablets, resistance test, blood pressure and cancer tests are general knowledge.
