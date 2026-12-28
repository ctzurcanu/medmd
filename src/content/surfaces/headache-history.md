---
title: 'Headache: what to ask'
license: cc-by-nc-sa-3.0
diagram:
  summary: 'The story makes the diagnosis.'
  topic: Brain and nerves
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Headache' }]
  specialties: [Neurology, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [aian-headache-2012/talk]
    new: [aian-headache-2012/since]
    warn: [aian-headache-2012/since]
    types: [aian-headache-2012/types]
    long: [aian-headache-2012/long]
    short: [aian-headache-2012/long, aian-headache-2012/trig]
    lng: [aian-headache-2012/long, aian-headache-2012/aura, aian-headache-2012/trig]
    over: [aian-headache-2012/over]
    med: [aian-headache-2012/over]
    last: [aian-headache-2012/three, aian-headache-2012/fam]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Headache: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:warn', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Let the patient tell first;<br/>relatives add later"] --> new{"New, or different<br/>from before?"}
  new -->|yes| warn["Look for warning<br/>signs first"]
  new -->|"no, known for long"| types["One kind or several? For each: where,<br/>how often, how strong, what kind of pain"]
  types --> long{"How long is<br/>an attack?"}
  long -->|"under 4 hours"| short["Cluster headache, neuralgia:<br/>red eye, tears, season, touch?"]
  long -->|over 4 hours| lng["Migraine or tension: sick, light, aura,<br/>menstruation, worse on moving?"]
  short --> over{"Pain medicine<br/>on many days?"}
  lng --> over
  over -->|yes| med["The medicine itself can<br/>cause the headache"]
  over -->|no| last["Family, work, life; then: what did I not<br/>ask, why now, what do you expect?"]
  med --> last
  click warn "/diagrams/headache-warning-signs"
```

Point at a box to see the recommendation behind it.

Red eye, tears, sickness and light as signs are general knowledge.
