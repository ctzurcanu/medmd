---
title: 'Severe gum disease (periodontitis)'
license: cc-by-4.0
diagram:
  summary: 'Loose teeth can often be kept.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Periodontitis' }]
  specialties: [Dentistry]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    clean: [bsp-perio-2026/step]
    deep: none
    pock: none
    surg: none
    loose: [bsp-perio-2026/splint]
    spl: [bsp-perio-2026/splint, bsp-perio-2026/keep]
    repl: [bsp-perio-2026/step, bsp-perio-2026/impl]
    care: [bsp-perio-2026/three, bsp-perio-2026/risk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe gum disease (periodontitis)' }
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
  start["Bleeding gums, loose or moved teeth,<br/>teeth lost"] --> clean["Step 1: learn cleaning between<br/>teeth, stop smoking, sugar"]
  clean --> deep["Step 2: clean the roots<br/>below the gum"]
  deep --> pock{"Deep pockets<br/>after 3 months?"}
  pock -->|yes| surg["Clean again, or<br/>gum surgery"]
  pock -->|no| loose{"Teeth loose<br/>or missing?"}
  surg --> loose
  loose -->|loose| spl["Keep them; join<br/>them by a splint"]
  loose -->|missing| repl["Bridge or implant, only<br/>when the gums are quiet"]
  loose -->|neither| care["Dental care every 3 months,<br/>later by risk"]
  spl --> care
  repl --> care
```

Point at a box to see the recommendation behind it.

Steps 1 to 3 are described from general knowledge. Diabetes and gum disease make each other worse.
