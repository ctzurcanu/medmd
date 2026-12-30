---
title: "After a first episode of psychosis has settled"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How long to offer maintenance treatment, what support to include and how to approach stopping."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Psychosis" }, { name: "Schizophrenia" }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system, Mental health]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [who-mhgap-2023/PSY2]
    offer: [who-mhgap-2023/PSY2]
    support: [who-mhgap-2023/PSY11]
    review: [who-mhgap-2023/PSY2, who-mhgap-2023/PSY2-decision]
    change_: [who-mhgap-2023/PSY2, who-mhgap-2023/PSY2-taper]
    continue_: [who-mhgap-2023/PSY2-decision]
    taper: [who-mhgap-2023/PSY2-taper]
    watch: [who-mhgap-2023/PSY2-taper]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "After a first episode of psychosis has settled" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult in remission after<br/>a first episode of psychosis"]
  start --> offer["Offer antipsychotic maintenance<br/>for a minimum of 7–12 months"]
  start --> support["Also offer education, family support<br/>or cognitive behavioural therapy"]
  offer --> review["Review benefit, side effects and<br/>preferences with the person"]
  support --> review
  review --> change_{"Joint decision to stop<br/>the medicine?"}
  change_ -->|no| continue_["Continue shared decisions about<br/>medication and psychosocial care"]
  change_ -->|yes| taper["Reduce the dose slowly<br/>under clinical supervision"]
  taper --> watch["Teach the person and family<br/>early warning signs and monitor<br/>closely for relapse"]
```

Point at a box to see its supporting recommendation.

The minimum duration is a guide for maintenance care. It does not set a date to stop treatment. See also [antipsychotic side effects](../antipsychotic-side-effects/).
