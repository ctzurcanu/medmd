---
title: 'Red eye: harmless or urgent?'
license: za-ndoh
diagram:
  summary: 'Pain and vision are the warning signs.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Conjunctivitis' }, { name: 'Angle-closure glaucoma' }, { name: 'Keratitis' }]
  specialties: [Ophthalmology, General practice, Emergency medicine]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    bad: [za-eye/ac, za-eye/he, za-eye/co, za-eye/uv]
    hard: [za-eye/ac]
    glau: [za-eye/ac]
    cor: [za-eye/he, za-eye/co]
    ker: [za-eye/he, za-eye/co]
    uve: [za-eye/uv]
    pus: [za-eye/ba, za-eye/go]
    bac: [za-eye/ba]
    gon: [za-eye/go]
    vir: [za-eye/vi]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Red eye: harmless or urgent?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Red eye"] --> bad{"Severe pain, poor vision or<br/>light hurts?"}
  bad -->|no| pus{"Pus?"}
  pus -->|no, watery| vir["Viral: rinse;<br/>heals by itself"]
  pus -->|some| bac["Chloramphenicol ointment<br/>for 7 days"]
  pus -->|a great deal,<br/>swollen lids| gon["Gonorrhoea: eye<br/>specialist at once"]
  bad -->|yes| hard{"Hard eye, hazy cornea,<br/>fixed pupil?"}
  hard -->|yes| glau["Acute glaucoma: acetazolamide,<br/>timolol, specialist now"]
  hard -->|no| cor{"Ulcer or white spot<br/>on the cornea?"}
  cor -->|yes| ker["Corneal infection: specialist;<br/>no steroid drops"]
  cor -->|no| uve["Perhaps inflammation inside<br/>the eye: specialist"]
```

Point at a box to see the recommendation behind it.

A chemical in the eye is rinsed at once, before anything else. Injuries are not covered here.
