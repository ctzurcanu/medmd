---
title: 'Painful joints: what to ask'
license: cc-by-4.0
diagram:
  summary: 'How many, how stiff, how fast?'
  topic: "Bones, joints and pain"
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Arthralgia' }, { name: 'Arthritis' }]
  specialties: [Rheumatology, General practice, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    spot: [safp-arthritis-2020/art]
    many: [safp-arthritis-2020/ask]
    stiff: [safp-arthritis-2020/ask]
    inf: [safp-arthritis-2020/early]
    diary: [safp-arthritis-2020/dia]
    start: none
    hot: none
    em: none
    soft: none
    wear: none
    also_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Painful joints: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Painful joint"] --> hot{"One joint, hot and swollen,<br/>or fever?"}
  hot -->|yes| em["Today: could<br/>be infected"]
  hot -->|no| spot{"Pain at one spot, only when<br/>you move it yourself?"}
  spot -->|yes| soft["Tendon, muscle or bursa:<br/>new work or sport?"]
  spot -->|no| many["How many joints? Small or large?<br/>Both sides alike?"]
  many --> stiff{"Stiff in the morning for<br/>more than an hour, swollen?"}
  stiff -->|yes| inf["Inflammation: rheumatologist<br/>within weeks"]
  stiff -->|"no, worse on use"| wear["Osteoarthritis<br/>likely"]
  inf --> also_["Rash, psoriasis, dry eyes, bowel,<br/>infection or sex partner new?"]
  wear --> diary["Diary: pain, stiffness,<br/>tiredness, mood"]
  click em "/diagrams/hot-swollen-joint"
  click wear "/diagrams/osteoarthritis"
```

Point at a box to see the recommendation behind it.

The hot joint, the limit of one hour, the weeks and the questions about other organs are general knowledge.
