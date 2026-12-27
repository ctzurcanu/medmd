---
title: 'Treating a migraine attack'
license: cc-by-4.0
diagram:
  summary: 'Two steps: a painkiller first, a triptan when that fails.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Migraine' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    one: [ehf-headache-2019/m1, ehf-headache-2019/m1p, ehf-headache-2019/mavoid]
    ok: [ehf-headache-2019/m1p]
    keep: [ehf-headache-2019/m1p]
    age: [ehf-headache-2019/mchild]
    ref: [ehf-headache-2019/mchild]
    ci: [ehf-headache-2019/m2no]
    noci: [ehf-headache-2019/m2no]
    two: [ehf-headache-2019/m2, ehf-headache-2019/m2max]
    rel: [ehf-headache-2019/mrel]
    again: [ehf-headache-2019/mrel]
    try: [ehf-headache-2019/m2try]
    pro: [ehf-headache-2019/pind]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating a migraine attack' }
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
  start["Migraine attack"] --> one["Step one, early: aspirin,<br/>ibuprofen or diclofenac,<br/>with an antiemetic if needed"]
  one --> ok{"Works within<br/>three attacks?"}
  ok -->|yes| keep["Continue step one"]
  ok -->|no| age{"Child?"}
  age -->|yes| ref["Refer to<br/>a specialist"]
  age -->|no| ci{"Vascular disease or<br/>uncontrolled hypertension?"}
  ci -->|yes| noci["No triptans"]
  ci -->|no| two["Step two: a triptan while<br/>the headache is mild,<br/>under 10 days a month"]
  two --> rel{"Response?"}
  rel -->|comes back| again["Repeat the triptan;<br/>naproxen can be added"]
  rel -->|none| try["Try other triptans, then<br/>sumatriptan injection"]
  again --> pro["Still disabling: consider<br/>preventive treatment"]
  try --> pro
```

Point at a box to see the recommendation behind it.

No opioids or barbiturates at any step. See also [preventing migraine](../migraine-prevention/).
