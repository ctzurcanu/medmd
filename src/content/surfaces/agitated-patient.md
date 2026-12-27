---
title: 'A person who is agitated or aggressive'
license: za-ndoh
diagram:
  summary: 'Words, then tablets, then injection.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Agitation' }, { name: 'Psychosis' }]
  specialties: [Psychiatry, Emergency medicine]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-mental/a1]
    calm: [za-mental/a1]
    talk: [za-mental/a1]
    ill: [za-mental/a2]
    del: [za-mental/a2]
    tab: [za-mental/a3]
    ok: [za-mental/a4]
    inj: [za-mental/a4, za-mental/a5]
    watch: [za-mental/a5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A person who is agitated or aggressive' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Agitated or aggressive: stay calm,<br/>quiet place, call help"] --> calm{"Calmer with<br/>talking?"}
  calm -->|yes| talk["Listen; find<br/>the cause"]
  calm -->|no| ill{"Confused, fever or<br/>injury?"}
  ill -->|yes| del["Treat the illness<br/>first"]
  ill -->|no| tab["Tablet: benzodiazepine, or<br/>olanzapine for psychosis"]
  tab --> ok{"Calmer after<br/>30–60 minutes?"}
  ok -->|no| inj["Injection into muscle;<br/>restraint only as last resort"]
  ok -->|yes| watch["Watch breathing"]
  inj --> watch
```

Point at a box to see the recommendation behind it.

Low blood sugar and alcohol withdrawal are common hidden causes.
