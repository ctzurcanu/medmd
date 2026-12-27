---
title: 'Hip dysplasia in babies'
license: cc-by-4.0
diagram:
  summary: 'Examine, ultrasound, treat early.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Developmental dysplasia of the hip' }]
  specialties: [Paediatrics, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Screening, Diagnosis]
  patients: [Children]
  boxes:
    start: [it-ddh-2020/clunk, it-ddh-2020/click, it-ddh-2020/lim]
    clunk: [it-ddh-2020/clunk, it-ddh-2020/lim]
    week: [it-ddh-2020/clunk]
    us: [it-ddh-2020/all]
    norm: none
    rep: [it-ddh-2020/rep]
    mild: none
    har: none
    ref: none
    fu: [it-ddh-2020/x]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hip dysplasia in babies' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Every newborn: move<br/>both hips gently"] --> clunk{"Clunk, or one hip<br/>opens less?"}
  clunk -->|yes| week["Ultrasound in<br/>the first week"]
  clunk -->|no| us["Ultrasound at<br/>4–6 weeks"]
  week --> norm{"Hip on the<br/>ultrasound?"}
  us --> norm
  norm -->|normal| rep["Examine at every check<br/>until 6 months"]
  norm -->|immature| mild["Again after<br/>some weeks"]
  norm -->|dysplasia| har["Harness, begun before<br/>6–8 weeks if possible"]
  norm -->|out of joint| ref["Paediatric<br/>orthopaedist now"]
  har --> fu["Ultrasound, later<br/>one X-ray"]
  ref --> fu
```

Point at a box to see the recommendation behind it.

Many countries test only babies at risk: born bottom first, or hip disease in the family. Do not wrap the legs straight and tight. That and the treatment boxes are general knowledge.
