---
title: 'Anal fissure'
license: cc-by-4.0
diagram:
  summary: 'Sharp pain with every stool.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Anal fissure' }]
  specialties: [Surgery, General practice]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    odd: none
    oth: [siucp-fissure-2023/us]
    soft: [siucp-fissure-2023/cons, siucp-fissure-2023/metro]
    eight: none
    well: [siucp-fissure-2023/cons]
    nif: [siucp-fissure-2023/nif]
    again: none
    ctrl: [siucp-fissure-2023/lis]
    bot: [siucp-fissure-2023/bot]
    cut: [siucp-fissure-2023/lis, siucp-fissure-2023/dil]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Anal fissure' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sharp pain during and after stool,<br/>a little bright blood"] --> odd{"Tear at the side, several,<br/>fever, lump or weight loss?"}
  odd -->|yes| oth["Look for abscess, Crohn,<br/>infection, cancer"]
  odd -->|no| soft["Fibre, water, stool softener,<br/>warm sitz baths"]
  soft --> eight{"Healed after<br/>6–8 weeks?"}
  eight -->|yes| well["Keep stools soft"]
  eight -->|no| nif["Nifedipine with lidocaine<br/>on the skin, 6–8 weeks"]
  nif --> again{"Healed?"}
  again -->|yes| well
  again -->|no| ctrl{"Weak control of stool,<br/>or births with a tear?"}
  ctrl -->|yes| bot["Botulinum<br/>toxin"]
  ctrl -->|no| cut["Small cut of the inner<br/>muscle, or botulinum"]
```

Point at a box to see the recommendation behind it.

Warning signs and the 6–8 weeks are general knowledge. Bleeding over 45 years needs a look into the bowel.
