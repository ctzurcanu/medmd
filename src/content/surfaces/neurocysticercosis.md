---
title: 'Pork tapeworm cysts in the brain'
license: cc-by-4.0
diagram:
  summary: 'Why the worm medicine is never the first step.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neurocysticercosis' }]
  specialties: [Infectious diseases, Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: [idsa-ncc-2018/img, idsa-ncc-2018/eitb, idsa-ncc-2018/aed]
    press: [idsa-ncc-2018/icp]
    low: [idsa-ncc-2018/icp]
    eye: [idsa-ncc-2018/eye]
    eyed: [idsa-ncc-2018/eye]
    ster: [idsa-ncc-2018/ster, idsa-ncc-2018/tb]
    many: [idsa-ncc-2018/one, idsa-ncc-2018/more]
    a: [idsa-ncc-2018/one]
    b: [idsa-ncc-2018/more]
    fu: [idsa-ncc-2018/mri]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pork tapeworm cysts in the brain' }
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
  start["Seizure and cysts on the scan:<br/>antiseizure medicine, blood test"] --> press{"Swelling or water<br/>on the brain?"}
  press -->|yes| low["Lower the pressure;<br/>no worm medicine"]
  press -->|no| eye{"Cyst in<br/>the eye?"}
  eye -->|yes| eyed["Eye surgeon<br/>first"]
  eye -->|no| ster["Corticosteroid<br/>first"]
  ster --> many{"How many<br/>living cysts?"}
  many -->|one or two| a["Albendazole<br/>10–14 days"]
  many -->|more| b["Albendazole with<br/>praziquantel"]
  a --> fu["MRI every 6 months<br/>until gone"]
  b --> fu
```

Point at a box to see the recommendation behind it.

The eye surgeon first, and that cysts of only calcium need no worm medicine, are general knowledge.
