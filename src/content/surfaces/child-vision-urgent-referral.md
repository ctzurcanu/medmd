---
title: "White pupil, cloudy eye or sight loss in a child"
license: za-ndoh
diagram:
  summary: "Identify children who need urgent ophthalmology assessment even when the eye looks otherwise normal."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Leukocoria" }, { name: "Congenital glaucoma" }, { name: "Vision loss" }]
  specialties: ["Paediatrics", "Ophthalmology"]
  systems: ["Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    start: [za-paediatric-2026/white-pupil, za-paediatric-2026/glaucoma-child, za-paediatric-2026/vision-sudden, za-paediatric-2026/vision-gradual]
    reflex: [za-paediatric-2026/white-pupil]
    glaucoma: [za-paediatric-2026/glaucoma-child]
    sudden: [za-paediatric-2026/vision-sudden]
    gradual: [za-paediatric-2026/vision-gradual]
    urgent: [za-paediatric-2026/white-pupil, za-paediatric-2026/glaucoma-child, za-paediatric-2026/vision-sudden]
    soon: [za-paediatric-2026/vision-gradual]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "White pupil, cloudy eye or sight loss in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: "Eyes", select: ["TA98GROUP:A15.2.01.001"], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Which eye finding?"}
  reflex["White pupil or reduced or absent red reflex"]
  glaucoma["Suspected congenital glaucoma with features such as clouding or an enlarged eye"]
  sudden["Sudden vision loss"]
  gradual["Gradual vision loss despite refractive correction"]
  urgent["Urgent ophthalmology referral"]
  soon["Refer as soon as possible"]
  start --> reflex
  start --> glaucoma
  start --> sudden
  start --> gradual
  reflex --> urgent
  glaucoma --> urgent
  sudden --> urgent
  gradual --> soon
```

South African paediatric hospital guidance. A white pupil can indicate cataract or retinoblastoma. A normal-looking eye can still have serious disease behind sudden loss of sight. This pathway covers the listed warning signs only.
