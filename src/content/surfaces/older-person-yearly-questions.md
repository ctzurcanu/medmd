---
title: 'Growing older well: ten things to ask'
license: ogl-3.0
diagram:
  summary: 'Not one illness, but the whole day.'
  topic: Emergencies and surgery
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Healthy aging' }, { name: 'Aged' }]
  specialties: [General practice, Geriatrics]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Older people]
  boxes:
    eat: [ohid-ageing-2022/body]
    move: [ohid-ageing-2022/body]
    fall: [ohid-ageing-2022/body]
    sense: [ohid-ageing-2022/sense]
    mood: [ohid-ageing-2022/mind]
    home_: [ohid-ageing-2022/home]
    med: [ohid-ageing-2022/med]
    care: [ohid-ageing-2022/carer]
    prev: [ohid-ageing-2022/prev]
    start: none
    f2: none
    plan_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Growing older well: ten things to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Once a year,<br/>with time"] --> eat["Do you eat and<br/>drink enough?"]
  eat --> move["How much do you move?<br/>Strength and balance too?"]
  move --> fall{"A fall in the<br/>last year?"}
  fall -->|yes| f2["Ask more<br/>about the fall"]
  fall -->|no| sense["Sight and hearing:<br/>when last checked?"]
  f2 --> sense
  sense --> med["Can you manage your<br/>medicines?"]
  med --> mood["Often sad<br/>or lonely?"]
  mood --> home_["Is the home warm?<br/>Who can you call?"]
  home_ --> care["Do you care for someone?<br/>Who cares for you?"]
  care --> prev["Vaccinations and<br/>screening up to date?"]
  prev --> plan_["Choose together the one or two<br/>things that matter most"]
  click f2 "/diagrams/falls-questions"
  click mood "/diagrams/depression-adults-screening"
```

Point at a box to see the recommendation behind it.

Doing this once a year, the wording and the last step are general knowledge.
