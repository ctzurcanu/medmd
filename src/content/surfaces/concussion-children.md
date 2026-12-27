---
title: 'Concussion in children'
license: cdc-public-domain
diagram:
  summary: 'No routine scan, short rest, step by step back.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Concussion' }, { name: 'Traumatic brain injury' }]
  specialties: [Paediatrics, Emergency medicine, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    red: none
    em: none
    sc: [cdc-mtbi-child-2025/sc, cdc-mtbi-child-2025/img]
    risk: [cdc-mtbi-child-2025/risk]
    rest: [cdc-mtbi-child-2025/rest]
    act: [cdc-mtbi-child-2025/inst]
    fu: [cdc-mtbi-child-2025/risk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Concussion in children' }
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
  start["Blow to the head"] --> red{"Danger signs?"}
  red -->|yes| em["Emergency care"]
  red -->|no| sc["Symptom scale for the age;<br/>no routine scan"]
  sc --> risk["Look for risks of<br/>slow recovery"]
  risk --> rest["Rest for no more<br/>than 1–2 days"]
  rest --> act["Step by step back to school<br/>and activity"]
  act --> fu["Closer follow-up if<br/>recovery may be slow"]
```

Point at a box to see the recommendation behind it.

Danger signs, such as repeated vomiting, seizures or growing drowsiness, are general medical knowledge and not taken from this CDC page. The page lists 5 of the 19 sets of recommendations.
