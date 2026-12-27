---
title: 'Acute pancreatitis'
license: cc-by-4.0
diagram:
  summary: 'First tests, fluids, antibiotics only for infection, and when the gallbladder is removed.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pancreatitis' }]
  specialties: [Surgery, Emergency medicine, Gastroenterology, Intensive care]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    us: [wses-pancreatitis-2019/us]
    fluid: [wses-pancreatitis-2019/fluid]
    organ: [wses-pancreatitis-2019/icu]
    icu: [wses-pancreatitis-2019/icu, wses-pancreatitis-2019/ct]
    inf: [wses-pancreatitis-2019/infab, wses-pancreatitis-2019/noab]
    ab: [wses-pancreatitis-2019/infab, wses-pancreatitis-2019/pen]
    noab: [wses-pancreatitis-2019/noab]
    stone: [wses-pancreatitis-2019/us, wses-pancreatitis-2019/cause]
    coll: [wses-pancreatitis-2019/chole, wses-pancreatitis-2019/defer]
    now: [wses-pancreatitis-2019/chole]
    wait: [wses-pancreatitis-2019/defer]
    other: [wses-pancreatitis-2019/cause]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute pancreatitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
      - { id: gallbladder, label: Gallbladder, latin: 'vesica biliaris', select: ['ZA:Gallbladder'], around: [skeletal, digestive] }
links:
  - { from: 'box:icu', to: pancreas, type: shown-on-body }
  - { from: 'box:ab', to: pancreas, type: shown-on-body }
  - { from: 'box:now', to: gallbladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute pancreatitis"] --> us["Ultrasound on<br/>admission"]
  us --> fluid["Early crystalloid fluids,<br/>reassessed often"]
  fluid --> organ{"Organ failure despite<br/>adequate fluids?"}
  organ -->|yes| icu["Intensive care;<br/>CT or MRI at 72 to 96 hours"]
  icu --> inf{"Infected<br/>necrosis?"}
  inf -->|yes| ab["Broad antibiotics that<br/>penetrate necrosis"]
  inf -->|no| noab["No routine<br/>antibiotics"]
  organ -->|no| stone{"Gallstones?"}
  stone -->|yes| coll{"Fluid around<br/>the pancreas?"}
  coll -->|no| now["Remove the gallbladder<br/>in the same admission"]
  coll -->|yes| wait["Wait until it has resolved<br/>or is stable"]
  stone -->|"no, and little alcohol"| other["Measure triglycerides<br/>and calcium"]
```

Point at a box to see the recommendation behind it.

Preventive antibiotics are not given in mild pancreatitis either.
