---
title: 'Sporotrichosis: fungus from cats and thorns'
license: cc-by-4.0
diagram:
  summary: 'A chain of lumps on the arm.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sporotrichosis' }]
  specialties: [Infectious diseases, Dermatology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [sbd-sporo-2022/lc, sbd-sporo-2022/cat]
    cult: none
    preg: [sbd-sporo-2022/iod]
    heat: [sbd-sporo-2022/amb]
    sev: [sbd-sporo-2022/itra]
    amb: [sbd-sporo-2022/itra]
    itra: [sbd-sporo-2022/itra, sbd-sporo-2022/no]
    alt: [sbd-sporo-2022/terb, sbd-sporo-2022/iod]
    cat: [sbd-sporo-2022/cat]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sporotrichosis: fungus from cats and thorns' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sore that does not heal, chain of lumps;<br/>sick cat or garden injury"] --> cult["Sample for<br/>fungus culture"]
  cult --> preg{"Pregnant?"}
  preg -->|yes| heat["Local warmth for skin disease;<br/>amphotericin B if severe"]
  preg -->|no| sev{"Lungs, brain or<br/>whole body?"}
  sev -->|yes| amb["Amphotericin B, then<br/>itraconazole"]
  sev -->|no| itra["Itraconazole 100–200 mg a day<br/>until healed"]
  itra -->|not possible| alt["Terbinafine, or<br/>potassium iodide"]
  itra --> cat["Treat the cat;<br/>handle with gloves"]
```

Point at a box to see the recommendation behind it.

Warmth, amphotericin B first in severe disease outside pregnancy, and gloves are general knowledge.
