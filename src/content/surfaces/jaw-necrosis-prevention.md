---
title: 'Bone medicines and teeth'
license: cc-by-4.0
diagram:
  summary: 'Preventing jaw necrosis (MRONJ).'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Bisphosphonate-associated osteonecrosis of the jaw' }]
  specialties: [Dentistry, Oncology]
  systems: [Musculoskeletal system]
  stages: [Prevention]
  patients: [Adults, Older people]
  boxes:
    start: [it-mronj-2020/check]
    beg: [it-mronj-2020/check]
    fix: [it-mronj-2020/check]
    need: [it-mronj-2020/spont]
    care: [it-mronj-2020/check]
    why: [it-mronj-2020/canc, it-mronj-2020/osteo]
    can: [it-mronj-2020/canc, it-mronj-2020/impl, it-mronj-2020/ab]
    ost: [it-mronj-2020/osteo, it-mronj-2020/stop, it-mronj-2020/ab]
    sign: [it-mronj-2020/spont]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bone medicines and teeth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, latin: 'dentes', select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Bisphosphonate or denosumab,<br/>planned or taken"] --> beg{"Not begun<br/>yet?"}
  beg -->|yes| fix["Dentist first: treat teeth<br/>and gums, then begin"]
  beg -->|already taking| need{"Tooth must<br/>come out?"}
  fix --> care["Brush, check-up<br/>every 6 months"]
  need -->|no| care
  need -->|yes| why{"For cancer or<br/>osteoporosis?"}
  why -->|"cancer, high dose"| can["Plan with the oncologist; gentle<br/>extraction, antibiotic; no implant"]
  why -->|osteoporosis| ost["Do it, with antibiotic; do not<br/>stop medicine on your own"]
  can --> sign["Bone visible or pain for over 8 weeks:<br/>jaw surgeon"]
  ost --> sign
```

Point at a box to see the recommendation behind it.

The 6 months and the 8 weeks are general knowledge. Stopping denosumab for osteoporosis by yourself can bring fractures.
