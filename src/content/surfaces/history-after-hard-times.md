---
title: 'Asking someone who has been through a lot'
license: ogl-3.0
diagram:
  summary: 'Safety first; not what is wrong, but what happened.'
  topic: Mental health and substance use
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Vulnerable populations' }, { name: 'Psychological trauma' }]
  specialties: [General practice, Psychiatry]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [ohid-vulnerable-2022/think]
    safe_: [ohid-vulnerable-2022/safe]
    lang: [ohid-vulnerable-2022/cult]
    dec: [ohid-vulnerable-2022/cult]
    risk: [ohid-vulnerable-2022/who]
    help_: [ohid-vulnerable-2022/serv]
    choice: none
    now_: none
    act: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asking someone who has been through a lot' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tense, silent, angry, or misses visits:<br/>what may have happened?"] --> safe_["Ask: what would help you<br/>feel safe here?"]
  safe_ --> lang["Which language? Anything we should<br/>know about your culture?"]
  lang --> dec["Who takes part in decisions<br/>about your health?"]
  dec --> choice["Say why you ask;<br/>any question may be left out"]
  choice --> risk["In care, alone, poor, bad housing,<br/>violence seen at home?"]
  risk --> now_{"In danger<br/>now?"}
  now_ -->|yes| act["Protection services<br/>today"]
  now_ -->|no| help_["Offer the local service<br/>that fits"]
  click risk "/diagrams/partner-violence-screening"
```

Point at a box to see the recommendation behind it.

The signs in the first box, leaving questions out and the question about danger are general knowledge.
