---
title: 'Atrial fibrillation: rate or rhythm?'
license: cc-by-nc-4.0
diagram:
  summary: 'When to cardiovert, slow the heart, or restore the rhythm.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Atrial fibrillation' }]
  specialties: [Cardiology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [aphrs-af-rhythm-2026/unst]
    cv: [aphrs-af-rhythm-2026/unst]
    rate: [aphrs-af-rhythm-2026/rate, aphrs-af-rhythm-2026/bb, aphrs-af-rhythm-2026/tgt]
    want: [aphrs-af-rhythm-2026/sdm, aphrs-af-rhythm-2026/sym, aphrs-af-rhythm-2026/hf]
    rhy: [aphrs-af-rhythm-2026/sym, aphrs-af-rhythm-2026/hf]
    keep: [aphrs-af-rhythm-2026/tgt]
    ok: none
    avn: [aphrs-af-rhythm-2026/avn]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Atrial fibrillation: rate or rhythm?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Unstable because of<br/>atrial fibrillation?"} -->|yes| cv["Electrical cardioversion<br/>at once"]
  start -->|no| rate["Beta-blocker (or diltiazem, verapamil):<br/>rate below 110 at first"]
  rate --> want{"Symptoms, or weak heart<br/>from or with the<br/>arrhythmia?"}
  want -->|yes| rhy["Rhythm control: cardioversion,<br/>drugs or ablation"]
  want -->|no| keep["Continue rate control;<br/>decide together"]
  keep --> ok{"Rate and symptoms<br/>controlled?"}
  ok -->|no| avn["Consider rhythm control, or AV node<br/>ablation + pacemaker"]
```

Point at a box to see the recommendation behind it.

A beta-blocker is generally not combined with verapamil or diltiazem, because the heart may become too slow. Stroke prevention is decided separately: see [preventing stroke](../atrial-fibrillation-stroke-prevention/).
