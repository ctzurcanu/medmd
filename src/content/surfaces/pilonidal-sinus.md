---
title: 'Pilonidal sinus'
license: cc-by-4.0
diagram:
  summary: 'Painful hole or lump above the buttocks.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pilonidal sinus' }]
  specialties: [Surgery]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    abs: [siccr-pil-2021/abs]
    dr: [siccr-pil-2021/abs]
    sym: none
    leave: [siccr-pil-2021/hair]
    few: [siccr-pil-2021/min]
    min: [siccr-pil-2021/min]
    off: [siccr-pil-2021/off, siccr-pil-2021/open]
    care: [siccr-pil-2021/hair]
    rec: [siccr-pil-2021/rec]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pilonidal sinus' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
links:
  - { from: 'box:start', to: sacrum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Small holes in the cleft above<br/>the buttocks"] --> abs{"Hot, swollen,<br/>very painful?"}
  abs -->|yes| dr["Open and drain today, beside<br/>the midline"]
  abs -->|no| sym{"Complaints?"}
  dr --> sym
  sym -->|no| leave["No operation; keep clean,<br/>less sitting"]
  sym -->|yes| few{"Only a<br/>few holes?"}
  few -->|yes| min["Small operation: clean out<br/>through the holes"]
  few -->|no| off["Remove it; close beside<br/>the midline"]
  min --> care["Laser against hair;<br/>do not shave"]
  off --> care
  care -->|returns| rec["Flap from the side,<br/>by a trained surgeon"]
```

Point at a box to see the recommendation behind it.

Leaving it without complaints and the place of the cut are general knowledge.
