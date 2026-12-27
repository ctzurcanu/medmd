---
title: 'Carbon monoxide poisoning'
license: cc-by-4.0
diagram:
  summary: 'Oxygen at once, the tests to do, and when hyperbaric oxygen is considered.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Carbon monoxide poisoning' }]
  specialties: [Emergency medicine, Intensive care, Toxicology]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [co-poisoning-2021/safe]
    o2: [co-poisoning-2021/o2]
    test: [co-poisoning-2021/bga, co-poisoning-2021/heart, co-poisoning-2021/neuro]
    intent: [co-poisoning-2021/tox]
    tox: [co-poisoning-2021/tox]
    sev: [co-poisoning-2021/hbo]
    hbo: [co-poisoning-2021/hbo, co-poisoning-2021/six, co-poisoning-2021/child]
    sym: [co-poisoning-2021/adm, co-poisoning-2021/goal]
    adm: [co-poisoning-2021/adm, co-poisoning-2021/goal]
    home: [co-poisoning-2021/adm]
    info: [co-poisoning-2021/dns]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Carbon monoxide poisoning' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:info', to: brain, type: shown-on-body }
  - { from: 'box:test', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected carbon monoxide:<br/>make the scene safe"] --> o2["100% oxygen at once,<br/>whatever the saturation"]
  o2 --> test["Blood gases with COHb,<br/>ECG, heart markers,<br/>neurological examination"]
  test --> intent{"Intentional?"}
  intent -->|yes| tox["Screen for<br/>other poisons"]
  tox --> sev
  intent -->|no| sev{"Severe signs,<br/>or pregnant?"}
  sev -->|yes| hbo["Hyperbaric oxygen<br/>within 6 hours"]
  sev -->|no| sym{"Symptoms, or COHb above 5%<br/>(10% in smokers)?"}
  sym -->|yes| adm["Admit; oxygen until COHb is<br/>below 3% and symptoms<br/>are gone"]
  sym -->|no| home["Admission not needed;<br/>consider it for children"]
  hbo --> info["Tell the patient about<br/>delayed neurological effects"]
  adm --> info
  home --> info
```

Point at a box to see the recommendation behind it.

The emergency and internal intensive care societies did not approve the advice on hyperbaric oxygen: they see it as a case-by-case decision. In children it is reserved for individual cases.
