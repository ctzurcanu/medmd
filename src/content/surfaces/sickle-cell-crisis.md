---
title: 'Sickle cell pain crisis'
license: za-ndoh
diagram:
  summary: 'Pain relief, fluid and oxygen.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sickle cell disease' }]
  specialties: [Haematology, Emergency medicine]
  systems: [Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-blood/s1]
    rx: [za-blood/s1]
    bad: [za-blood/s2]
    spec: [za-blood/s2]
    on: [za-blood/s3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sickle cell pain crisis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sickle cell disease with<br/>severe pain"] --> rx["Strong pain relief at once, fluids,<br/>oxygen, clot prevention"]
  rx --> bad{"Chest signs, stroke or<br/>very low haemoglobin?"}
  bad -->|yes| spec["Specialist now;<br/>transfusion"]
  bad -->|no| on["Later: folic acid, vaccines,<br/>hydroxyurea"]
```

Point at a box to see the recommendation behind it.

Fever in sickle cell disease is an emergency of its own; that is general knowledge.
