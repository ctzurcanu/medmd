---
title: "Thrombosis prevention after spinal cord injury"
license: us-government-work
diagram:
  summary: "Combine mechanical prevention with early medication when safe and investigate new symptoms."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Spinal cord injury" }, { name: "Deep vein thrombosis" }]
  specialties: [Neurosurgery, Orthopaedics, Intensive care]
  systems: [Nervous system, Cardiovascular system]
  stages: [Prevention, Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-spine-2020/p10-dvt]
    early: [jts-spine-2020/p11-drugs]
    symptom: [jts-spine-2020/p11-image]
    image: [jts-spine-2020/p11-image]
    maintain: [jts-spine-2020/p11-maintain]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Thrombosis prevention after spinal cord injury" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute spinal cord injury<br/>Eligible for drug prophylaxis"] --> early["Use pneumatic compression<br/>and start prophylactic heparin early,<br/>within 72 hours of injury or repair"]
  early --> symptom{"Signs or symptoms<br/>of deep vein thrombosis?"}
  symptom -->|yes| image["Obtain imaging to confirm<br/>or exclude thrombosis"]
  symptom -->|no| maintain["Maintain prevention and<br/>mobilise when appropriate"]
```

Point at a box to see its supporting recommendation.

This pathway assumes the clinical team has established that anticoagulant prophylaxis is safe. It addresses prevention. Confirmed [deep vein thrombosis](../deep-vein-thrombosis/) requires separate assessment.
