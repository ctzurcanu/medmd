---
title: "Persistent shock with a pelvic fracture"
license: us-government-work
diagram:
  summary: "Use focused trauma ultrasound to guide urgent bleeding control during resuscitation."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pelvic fracture" }, { name: "Haemorrhagic shock" }]
  specialties: [Emergency medicine, Surgery, Orthopaedics]
  systems: [Musculoskeletal system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-pelvis-2026/p4-shock]
    scan: [jts-pelvis-2026/p5-fast]
    lap: [jts-pelvis-2026/p5-positive]
    packing: [jts-pelvis-2026/p6-negative]
    ongoing: [jts-pelvis-2026/p6-negative]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent shock with a pelvic fracture" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pelvic fracture with systolic pressure<br/>below 90 mmHg despite a binder<br/>and blood resuscitation"] --> scan{"Abdominal FAST result?"}
  scan -->|positive| lap["Proceed directly to emergency<br/>laparotomy"]
  scan -->|negative| ongoing["Continue blood resuscitation<br/>en route to bleeding control"]
  ongoing --> packing["Urgent pelvic packing or embolisation<br/>with external fixation"]
```

Point at a box to see its supporting recommendation.

FAST is focused assessment with sonography for trauma. A negative or inconclusive study cannot exclude bleeding. Look for other sources throughout resuscitation.
