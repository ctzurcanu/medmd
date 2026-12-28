---
title: 'PQRSTU: six letters for any symptom'
license: cc-by-4.0
diagram:
  summary: 'For pain, but also for cough, itching or dizziness.'
  topic: Emergencies and surgery
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }, { name: 'Symptom assessment' }]
  specialties: [General practice, Emergency medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [openrn-reason-2023/own]
    many: [openrn-reason-2023/most]
    crit: [openrn-reason-2023/crit]
    p: [openrn-reason-2023/pq]
    q: [openrn-reason-2023/pq]
    r: [openrn-reason-2023/pq]
    s: [openrn-reason-2023/pq]
    t: [openrn-reason-2023/pq]
    u: [openrn-reason-2023/pq]
    fit: [openrn-reason-2023/open]
    first_: none
    em: none
    ask2: none
    next_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'PQRSTU: six letters for any symptom' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["What brings you here?<br/>Write down the very words"] --> many{"Several<br/>problems?"}
  many -->|yes| first_["Which worries you<br/>most today?"]
  many -->|no| crit
  first_ --> crit{"Chest pain, no air, sudden weakness, speech or<br/>sight, bleeding, wants to die?"}
  crit -->|yes| em["Stop asking:<br/>get help"]
  crit -->|no| p["P: what brings it on,<br/>what eases it?"]
  p --> q["Q: what does<br/>it feel like?"]
  q --> r["R: where, and does<br/>it spread?"]
  r --> s["S: how strong,<br/>0 to 10?"]
  s --> t["T: since when, how often,<br/>what have you taken?"]
  t --> u["U: what do you<br/>think it is?"]
  u --> fit{"Do the answers<br/>fit together?"}
  fit -->|no| ask2["Ask openly: tell me<br/>more about that"]
  fit -->|yes| next_["Earlier illnesses, medicines,<br/>allergies"]
  click em "/diagrams/emergency-history-sample"
  click next_ "/diagrams/focused-history"
```

Point at a box to see the recommendation behind it.


