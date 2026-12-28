---
title: '“I suddenly see badly”'
license: cc-by-nc-4.0
diagram:
  summary: 'One eye or both, pain or not, how fast?'
  topic: Skin and allergy
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Vision disorders' }, { name: 'Blindness' }]
  specialties: [Ophthalmology, Emergency medicine, General practice, Neurology]
  systems: [Sense organs]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    eye: [vision-loss-2026/eye]
    both_: [vision-loss-2026/eye]
    pain_: [vision-loss-2026/pain]
    gl: [vision-loss-2026/sym, vision-loss-2026/pain]
    ret: [vision-loss-2026/sym]
    vess: [vision-loss-2026/fast]
    gca_: [vision-loss-2026/gca]
    back: [vision-loss-2026/brief]
    op_: [vision-loss-2026/op]
    start: none
    inf: none
    det: none
    ster: none
    urg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: '“I suddenly see badly”' }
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
  start["Cover one eye, then the other:<br/>which one sees badly?"] --> eye{"One or<br/>both?"}
  eye -->|both| both_["Think of the brain: stroke,<br/>migraine"]
  eye -->|one| op_{"Eye operation or injection<br/>in the last days?"}
  op_ -->|yes| inf["Infection in the eye:<br/>eye hospital now"]
  op_ -->|no| pain_{"Does it<br/>hurt?"}
  pain_ -->|yes| gl["Halos and vomiting: glaucoma. Hurts to move:<br/>nerve. Contact lens: cornea"]
  pain_ -->|no| ret{"Flashes, floaters,<br/>a curtain?"}
  ret -->|yes| det["Retina coming<br/>loose"]
  ret -->|no| vess["Gone in seconds:<br/>blocked vessel"]
  vess --> gca_{"Over 50: headache, sore scalp,<br/>jaw hurts on chewing?"}
  gca_ -->|yes| ster["Giant cell arteritis: treat at once,<br/>the other eye is at risk"]
  gca_ -->|no| urg
  gl --> urg["Eye doctor<br/>today"]
  det --> urg
  both_ --> back["Came back by itself?<br/>Just as urgent"]
  click both_ "/diagrams/stroke-first-hours"
```

Point at a box to see the recommendation behind it.

That the other eye is at risk, and treating at once, are general knowledge.
