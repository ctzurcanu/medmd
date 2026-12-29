---
title: 'History with a learning disability'
license: ogl-3.0
diagram:
  summary: 'Speak to the person, wait, and look for pain.'
  topic: Mental health and substance use
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Intellectual disability' }, { name: 'Medical history taking' }]
  specialties: [General practice, Emergency medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Adolescents]
  boxes:
    start: [ohid-learning-2025/speak]
    how_: [ohid-learning-2025/pass]
    say_: [ohid-learning-2025/plain]
    wait_: [ohid-learning-2025/wait]
    new_: [ohid-learning-2025/behav]
    body: [ohid-learning-2025/shadow]
    carer: [ohid-learning-2025/speak]
    year: [ohid-learning-2025/check]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'History with a learning disability' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Greet the person first,<br/>then the carer"] --> how_["How do you like to talk? Signs,<br/>pictures, hospital passport?"]
  how_ --> say_["Short sentences, one question<br/>at a time, quiet room"]
  say_ --> wait_["Wait 7 seconds. Then ask the person<br/>to tell it in their own words"]
  wait_ --> carer["Ask the carer: what is different<br/>from usual? Since when?"]
  carer --> new_{"New behaviour, or<br/>eats, sleeps less?"}
  new_ -->|yes| body["Look for illness: teeth, ears, bowel,<br/>infection, injury, medicines"]
  new_ -->|no| year["Yearly check, vaccinations,<br/>screening done?"]
  body --> year
```

Point at a box to see the recommendation behind it.

The list of places to look is general knowledge.
