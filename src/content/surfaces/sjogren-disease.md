---
title: 'Sjögren disease'
license: cc-by-4.0
diagram:
  summary: 'Confirming it, treating dryness, and spotting lymphoma.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sjögren disease' }]
  specialties: [Rheumatology, Ophthalmology, Dentistry]
  systems: [Immune system, Digestive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [bsr-sjogren-2024/ena, bsr-sjogren-2024/us]
    sure: none
    bx: [bsr-sjogren-2024/bx]
    need: none
    eye: [bsr-sjogren-2024/eye, bsr-sjogren-2024/oph]
    mouth: [bsr-sjogren-2024/mouth]
    hcq: [bsr-sjogren-2024/hcq, bsr-sjogren-2024/no]
    lump: [bsr-sjogren-2024/lym]
    lym: [bsr-sjogren-2024/lym]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sjögren disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
      - { id: teeth, label: Teeth, latin: 'dentes', select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:eye', to: eyes, type: shown-on-body }
  - { from: 'box:mouth', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Dry eyes and mouth:<br/>ENA antibodies<br/>and ultrasound"] --> sure{"Clear?"}
  sure -->|no| bx["Lip biopsy"]
  sure -->|yes| need["Sjögren disease"]
  bx -->|confirmed| need
  need --> eye["Eyes: preservative-free drops,<br/>warm compress"]
  need --> mouth["Mouth: saliva substitute,<br/>fluoride, pilocarpine"]
  need --> hcq["Fatigue or whole-body symptoms:<br/>try hydroxychloroquine<br/>6 to 12 months"]
  need --> lump{"New gland<br/>swelling?"}
  lump -->|yes| lym["Investigate early<br/>for lymphoma"]
```

Point at a box to see the recommendation behind it.

In pregnancy, hydroxychloroquine is considered with anti-Ro antibodies, and aspirin is recommended for those at high risk of pre-eclampsia. Steroid or ciclosporin drops are for the eye clinic. See also [dry eye](../dry-eye/).
