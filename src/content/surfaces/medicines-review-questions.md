---
title: 'Many medicines: does each still help?'
license: cc-by-4.0
diagram:
  summary: 'Five questions for every box on the table.'
  topic: Mental health and substance use
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Polypharmacy' }, { name: 'Deprescriptions' }]
  specialties: [Geriatrics, General practice, Pharmacy]
  systems: [Whole body]
  stages: [Follow-up, Prevention]
  patients: [Older people]
  boxes:
    start: [it-deprescribe-2023/when]
    old_: [it-deprescribe-2023/classes]
    plan_: [it-deprescribe-2023/plan]
    slow: [it-deprescribe-2023/taper]
    again: [it-deprescribe-2023/plan]
    why: none
    take: none
    good: none
    look: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Many medicines: does each still help?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Put every medicine<br/>on the table"] --> why["For each: what is it for?<br/>Is that problem still there?"]
  why --> take["Do you really take it?<br/>How, and how often?"]
  take --> good["Does it help? Any trouble<br/>since you take it?"]
  good --> old_{"Sleeping pill, NSAID, acid blocker,<br/>antipsychotic, opioid?"}
  old_ -->|yes| look["Look twice: still<br/>worth the risk?"]
  old_ -->|no| plan_
  look --> plan_["What matters most to you?<br/>Choose together"]
  plan_ --> slow["Stop one at a time,<br/>slowly"]
  slow --> again["Ask again in a few weeks:<br/>what came back, what got better?"]
  click take "/diagrams/medicines-history"
  click good "/diagrams/new-symptom-from-a-medicine"
```

Point at a box to see the recommendation behind it.

The questions on purpose, use and benefit follow common practice in medicines review; their wording is general knowledge.
