---
title: "Managing symptoms that occur together in cancer"
license: nci-text
diagram:
  summary: "Look for a driving symptom, treatment side effect or shared source of distress before adding medicines."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cancer symptom cluster" }]
  specialties: [Oncology, Palliative care]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-cancer-symptom-clusters-hp/links]
    relationship: [nci-cancer-symptom-clusters-hp/links]
    explain: [nci-cancer-symptom-clusters-hp/links]
    primary: [nci-cancer-symptom-clusters-hp/driver]
    treatment: [nci-cancer-symptom-clusters-hp/adverse]
    shared: [nci-cancer-symptom-clusters-hp/social]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Managing symptoms that occur together in cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Several symptoms during cancer care"] --> relationship{"What appears to<br/>connect them?"}
  relationship -->|one drives others| primary["Treat the primary symptom first"]
  relationship -->|treatment side effect| treatment["Review the triggering treatment<br/>and alternatives"]
  relationship -->|shared distress| shared["Address the underlying<br/>social or psychological problem"]
  primary --> explain["Explain how changes may affect<br/>the whole group of symptoms"]
  treatment --> explain
  shared --> explain
```

Point at a box to see its supporting recommendation.

For example, insomnia may cause daytime fatigue. A sleep medicine can also cause daytime fatigue. The distinction changes what the team addresses first.
