---
title: "Cognitive changes after cancer treatment"
license: nci-text
diagram:
  summary: "Review reversible contributors and determine whether neuroimaging is warranted."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cognitive impairment" }, { name: "Cancer survivorship" }]
  specialties: [Oncology, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [nci-cognitive-impairment-hp/baseline]
    history: [nci-cognitive-impairment-hp/baseline]
    meds: [nci-cognitive-impairment-hp/contributors]
    signs: [nci-cognitive-impairment-hp/exam]
    concern: [nci-cognitive-impairment-hp/exam]
    routine: [nci-cognitive-impairment-hp/imaging]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cognitive changes after cancer treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: front }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult cancer survivor reports<br/>a change in thinking or memory"] --> history["Establish prior function and<br/>review cancer treatment"]
  history --> meds["Check medicines, supplements<br/>and other illnesses"]
  meds --> signs{"Concern for a specific<br/>neurological complication?"}
  signs -->|yes| concern["Investigate the suspected cause<br/>Consider neuroimaging"]
  signs -->|no| routine["Routine neuroimaging<br/>is generally unnecessary"]
```

Point at a box to see its supporting recommendation.

This is a survivorship assessment for non-acute concerns. Focal findings are unusual and warrant assessment for another cause.
