---
title: 'Torn cruciate ligament in the knee'
license: cc-by-4.0
diagram:
  summary: 'Operation or exercise?'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Anterior cruciate ligament injury' }]
  specialties: [Orthopaedics, Rehabilitation, Sports medicine]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    swell: [panther-acl-2020/rehab]
    men: [panther-acl-2020/men]
    op: [panther-acl-2020/inst]
    sport: [panther-acl-2020/sdm, panther-acl-2020/str]
    ex: [panther-acl-2020/rehab]
    give: [panther-acl-2020/inst]
    fine: [panther-acl-2020/str]
    soon: [panther-acl-2020/late]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Torn cruciate ligament in the knee' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:start', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Knee twisted, pop,<br/>swollen: examination, MRI"] --> swell["Bring down swelling;<br/>get full movement"]
  swell --> men{"Meniscus or other injury<br/>that needs repair?"}
  men -->|yes| op["Operation, then exercise<br/>for 9 months"]
  men -->|no| sport{"Back to sport with<br/>turning and jumping?"}
  sport -->|yes| soon["Talk about an<br/>early operation"]
  sport -->|no| ex["Exercise treatment<br/>for 3 months"]
  soon --> op
  ex --> give{"Knee still<br/>gives way?"}
  give -->|yes| op
  give -->|no| fine["No operation<br/>needed"]
```

Point at a box to see the recommendation behind it.

The times of 3 and 9 months are general knowledge.
