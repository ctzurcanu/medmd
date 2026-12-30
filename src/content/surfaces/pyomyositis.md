---
title: 'Suspected bacterial muscle infection in adults'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to find and drain a muscle abscess and use culture results to guide antibiotics.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Pyomyositis' }, { name: 'Muscle abscess' }]
  specialties: [Infectious diseases, Surgery, Emergency medicine]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [who-aware-2022/38-signs, who-aware-2022/38-samples]
    urgent: [who-aware-2022/38-signs, who-aware-2022/38-drugs]
    sick: [who-aware-2022/38-signs, who-aware-2022/38-drugs]
    scan: [who-aware-2022/38-images]
    abscess: [who-aware-2022/38-images, who-aware-2022/38-samples]
    drain: [who-aware-2022/38-samples]
    recheck: [who-aware-2022/38-signs, who-aware-2022/38-images]
    target: [who-aware-2022/38-drugs]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected bacterial muscle infection in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gluteus, label: Buttock muscles, select: ['ZA:Gluteus maximus muscle.l', 'ZA:Gluteus maximus muscle.r'], view: back }
links:
  - { from: 'box:start', to: gluteus, type: shown-on-body }
  - { from: 'box:scan', to: gluteus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever and focal muscle pain,<br/>often in a leg or buttock.<br/>Obtain blood cultures if feasible"] --> urgent{"Severe illness or<br/>suspected sepsis?"}
  urgent -->|yes| sick["Start empiric antibiotics now<br/>Treat sepsis if present"]
  urgent -->|no| scan["Assess with imaging<br/>Ultrasound can locate pus<br/>Consider MRI or CT"]
  sick --> scan
  scan --> abscess{"Drainable abscess?"}
  abscess -->|yes| drain["Drain and send fluid for<br/>microscopy and culture"]
  abscess -->|no| recheck["Check for a new abscess<br/>during treatment"]
  drain --> target(["Target antibiotics to results<br/>Use empiric therapy if<br/>sampling is impossible"])
  recheck --> target
```

Obtain blood cultures before antibiotics where feasible without delaying urgent care. An initial X-ray can help assess other causes. Monitor for sepsis throughout. An abscess can develop later, and ultrasound can help guide drainage.
