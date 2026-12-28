---
title: 'Dizzy: how long, and what starts it?'
license: cc-by-4.0
diagram:
  summary: 'Time and trigger say more than the word “dizzy”.'
  topic: Skin and allergy
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Dizziness' }, { name: 'Vertigo' }]
  specialties: [Neurology, Otorhinolaryngology, General practice, Emergency medicine]
  systems: [Nervous system, Sense organs]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    red: [vertigo-2025/red]
    time: [vertigo-2025/time]
    move: [vertigo-2025/trig]
    sec: [vertigo-2025/trig]
    hrs: [vertigo-2025/who]
    long_: [vertigo-2025/time]
    oth: [vertigo-2025/trig]
    start: none
    em: none
    bppv: none
    mig: none
    nerve: none
    bp: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dizzy: how long, and what starts it?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tell me without using<br/>the word “dizzy”"] --> red{"Double vision, slurred speech, numb,<br/>clumsy, new headache, deaf ear?"}
  red -->|yes| em["Emergency: could<br/>be a stroke"]
  red -->|no| time{"How long does<br/>it last?"}
  time -->|seconds| sec["Turning in bed,<br/>looking up?"]
  time -->|minutes to hours| hrs["Hearing changes, ringing, headache,<br/>light hurts?"]
  time -->|days without a break| long_["Virus before? Can the person<br/>stand and walk?"]
  time -->|always| oth["Which medicines? Worse when<br/>standing, in crowds?"]
  sec --> bppv["Loose crystals in the ear:<br/>positioning test"]
  hrs --> mig["Menière or migraine; first attack:<br/>rule out a small stroke"]
  long_ --> move{"Cannot stand<br/>unaided?"}
  move -->|yes| em
  move -->|no| nerve["Eye and head tests: nerve<br/>of balance, or stroke"]
  oth --> bp["Blood pressure lying and<br/>standing, nerves, mood"]
  click em "/diagrams/dizziness-warning-signs"
  click nerve "/diagrams/vertigo"
```

Point at a box to see the recommendation behind it.

The opening sentence, virus before, crowds, and blood pressure standing are general knowledge.
