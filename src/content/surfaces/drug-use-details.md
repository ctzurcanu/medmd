---
title: 'Yes, I take something: the next questions'
license: ogl-3.0
diagram:
  summary: 'What, how, how often, and what it does.'
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Substance-related disorders' }]
  specialties: [General practice, Psychiatry, Emergency medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Adolescents]
  boxes:
    start: [ohid-drugs-2022/how, ohid-drugs-2022/when]
    what: [ohid-drugs-2022/det]
    way: [ohid-drugs-2022/det]
    inj: [ohid-drugs-2022/harm]
    harm_: [ohid-drugs-2022/harm]
    dep: [ohid-drugs-2022/stop]
    slow: [ohid-drugs-2022/stop]
    adv_: [ohid-drugs-2022/adv]
    tst: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Yes, I take something: the next questions' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["This can come from drugs, so I ask<br/>everyone. Do you take any?"] --> what["Which ones? Also tablets that<br/>were not prescribed?"]
  what --> way["Smoked, swallowed, sniffed, injected?<br/>How often, how much?"]
  way --> inj{"Injected?"}
  inj -->|yes| tst["Own needles? Offer tests for<br/>hepatitis and HIV"]
  inj -->|no| harm_
  tst --> harm_["Overdose, voices, low mood, chest pain,<br/>trouble at work, home or police?"]
  harm_ --> dep{"Ill without it, or<br/>cannot stop?"}
  dep -->|yes| slow["Do not stop suddenly alone:<br/>specialist help"]
  dep -->|no| adv_["Short advice, a leaflet,<br/>a new appointment"]
  click start "/diagrams/drug-use-screening"
```

Point at a box to see the recommendation behind it.

Tablets not prescribed, own needles and the examples of trouble are general knowledge.
