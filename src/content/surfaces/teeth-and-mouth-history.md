---
title: 'Teeth and mouth: what to ask'
license: ogl-3.0
diagram:
  summary: 'Six questions any clinician can ask.'
  topic: "Eyes, ears, nose and teeth"
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Oral health' }]
  specialties: [General practice, Dentistry]
  systems: [Digestive system]
  stages: [Screening, Prevention]
  patients: [Adults, Children]
  boxes:
    now_: [ohid-dental-2021/sym]
    last_: [ohid-dental-2021/visit]
    clean_: [ohid-dental-2021/clean]
    sug: [ohid-dental-2021/sugar]
    smoke_: [ohid-dental-2021/smoke]
    alc_: [ohid-dental-2021/alc]
    em: none
    sore: none
    dry: none
    reg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Teeth and mouth: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, latin: 'dentes', select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:last_', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  now_{"Pain, swelling, bleeding,<br/>loose tooth, sore?"} -->|"swollen face, fever, cannot swallow"| em["Emergency<br/>today"]
  now_ -->|sore over 3 weeks| sore["Dentist or doctor soon:<br/>exclude cancer"]
  now_ -->|"other trouble, or none"| last_["Last dentist visit: a check,<br/>or a problem?"]
  sore --> last_
  last_ --> clean_["How often do you clean?<br/>Fluoride paste?"]
  clean_ --> sug["Sweet food and drinks:<br/>how often a day? At night?"]
  sug --> smoke_["Smoke, or chew<br/>tobacco or betel?"]
  smoke_ --> alc_["Alcohol?"]
  alc_ --> dry["Dry mouth from medicines?<br/>Bone medicine, heart valve?"]
  dry --> reg["Has a dentist?<br/>Help to find one"]
  click smoke_ "/diagrams/swallowing-trouble-history"
```

Point at a box to see the recommendation behind it.

Written for new arrivals in the United Kingdom, but fits everyone. Danger signs, the 3 weeks, fluoride, betel and the medicines question are general knowledge.
