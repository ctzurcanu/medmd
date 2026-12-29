---
title: 'Runners and endurance athletes: what to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'Load, bones, food, periods, sleep.'
  topic: "Bones, joints and pain"
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Running' }, { name: 'Athletic injuries' }]
  specialties: [Sports medicine, Orthopaedics, General practice]
  systems: [Musculoskeletal system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Adolescents]
  boxes:
    pain_: [rhc-runners-2024/inj]
    past_: [rhc-runners-2024/past]
    load_: [rhc-runners-2024/load]
    shoe_: [rhc-runners-2024/shoe]
    food_: [rhc-runners-2024/eat]
    cyc_: [rhc-runners-2024/cyc]
    sleep_: [rhc-runners-2024/rest]
    leak_: [rhc-runners-2024/leak]
    low: none
    red_: none
    heart_: none
    ecg: none
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Runners and endurance athletes: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:past_', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  pain_["Pain that changed your training<br/>for a week?"] --> past_["Ever a stress fracture?<br/>Pain last year, where?"]
  past_ --> load_["Days and distance in 4 weeks?<br/>More than before?"]
  load_ --> shoe_["New shoes or<br/>insoles?"]
  shoe_ --> food_["Skip meals, train on an empty<br/>stomach, lose weight?"]
  food_ --> cyc_["Women: 3 periods<br/>missed in a row?"]
  cyc_ --> low{"Yes to either, or<br/>stress fracture?"}
  low -->|yes| red_["Too little energy: check<br/>bones, hormones, eating"]
  low -->|no| sleep_["Rested on waking? Ill or low<br/>in the last 2 weeks?"]
  red_ --> sleep_
  sleep_ --> leak_["Leaking urine<br/>on the run?"]
  leak_ --> heart_{"Fainting, chest pain, or sudden<br/>death in the family?"}
  heart_ -->|yes| ecg["No race before<br/>a heart check"]
  heart_ -->|no| go["Train on,<br/>step by step"]
  click heart_ "/diagrams/sudden-death-in-the-family"
  click leak_ "/diagrams/urine-leakage-history"
  click cyc_ "/diagrams/menstrual-history"
```

Point at a box to see the recommendation behind it.

What a yes means (too little energy) and the heart questions are general knowledge.
