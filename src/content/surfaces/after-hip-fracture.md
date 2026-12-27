---
title: 'After a hip fracture'
license: cc-by-nc-4.0
diagram:
  summary: 'Getting back on the feet, and no second fracture.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hip fracture' }]
  specialties: [Orthopaedics, Geriatrics, Rehabilitation]
  systems: [Musculoskeletal system]
  stages: [Follow-up]
  patients: [Older people]
  boxes:
    start: [igfs-hip-2020/pain, igfs-hip-2020/ex]
    conf: [igfs-hip-2020/del]
    del: [igfs-hip-2020/del]
    day: [igfs-hip-2020/sore, igfs-hip-2020/prot]
    home: none
    reh: [igfs-hip-2020/ex]
    hom2: [igfs-hip-2020/ex]
    fall: [igfs-hip-2020/fall]
    bone: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'After a hip fracture' }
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
  start["Operated: pain relief, stand up<br/>on the first day"] --> conf{"Newly<br/>confused?"}
  conf -->|yes| del["Look for pain, infection,<br/>full bladder, medicines"]
  conf -->|no| day["Protect the skin; protein<br/>1.2–1.5 g/kg a day"]
  del --> day
  day --> home{"Safe<br/>at home?"}
  home -->|no| reh["Rehabilitation<br/>ward"]
  home -->|yes| hom2["Strength and balance<br/>training at home"]
  reh --> fall["Why the fall? Eyes, medicines,<br/>blood pressure, home"]
  hom2 --> fall
  fall --> bone["Osteoporosis<br/>treatment"]
```

Point at a box to see the recommendation behind it.

Standing on the first day and osteoporosis treatment are general knowledge.
