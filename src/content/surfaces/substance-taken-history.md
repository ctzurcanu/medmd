---
title: 'Drunk or drugged: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'What, how much, when, mixed with what?'
  topic: Emergencies and surgery
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Substance-related disorders' }, { name: 'Poisoning' }]
  specialties: [Emergency medicine, Psychiatry]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults, Adolescents]
  boxes:
    start: [ips-intox-2023/sev]
    abc: [ips-intox-2023/sev]
    trust: [ips-intox-2023/hide]
    what: [ips-intox-2023/ep]
    mix: [ips-intox-2023/ep, ips-intox-2023/mix]
    other: [ips-intox-2023/risk, ips-intox-2023/ben]
    why: none
    self: none
    ct: [ips-intox-2023/ct]
    prev: [ips-intox-2023/prev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Drunk or drugged: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Awake enough<br/>to talk?"} -->|no| abc["Breathing first; ask friends,<br/>search for packs"]
  abc --> ct["No story: sugar, and<br/>think of a head CT"]
  start -->|yes| trust["I ask in order to treat you,<br/>not to report you"]
  trust --> what["What, how much, how taken,<br/>when was the last?"]
  what --> mix["Mixed: alcohol, pills, opioids?<br/>From where?"]
  mix --> other["Fall, blow to the head, driving?<br/>Epilepsy, pregnancy, medicines?"]
  other --> why{"By mistake, for pleasure,<br/>or to die?"}
  why -->|to die| self["Do not leave alone;<br/>ask about suicide"]
  why -->|other| prev["Earlier times, daily use, withdrawal?<br/>Offer help"]
  self --> prev
  click self "/diagrams/suicide-questions"
```

Point at a box to see the recommendation behind it.

Searching for packs, sugar, the promise about reporting (check your law) and the question about intent are general knowledge.
