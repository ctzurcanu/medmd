---
title: 'Short of breath on the phone: is it severe?'
license: cc-by-4.0
diagram:
  summary: 'What the voice and a helper can tell.'
  topic: Emergencies and surgery
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Dyspnea' }, { name: 'Emergency medical dispatch' }]
  specialties: [Emergency medicine, General practice]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    talk: [sfmu-distress-2026/phone]
    help_: [sfmu-distress-2026/by]
    blue: [sfmu-distress-2026/phone]
    clear: [sfmu-distress-2026/phone]
    breaths: [sfmu-distress-2026/phone]
    cnt: [sfmu-distress-2026/count]
    amb: [sfmu-distress-2026/phone]
    soon: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Short of breath on the phone: is it severe?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:talk', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  talk{"Can the person say<br/>a whole sentence?"} -->|no| amb["Ambulance now,<br/>stay on the line"]
  talk -->|yes| help_["Someone beside you?<br/>Put on the video"]
  help_ --> blue{"Blue lips, heavy sweat,<br/>belly and chest out of step?"}
  blue -->|yes| amb
  blue -->|no| clear{"Awake and<br/>clear?"}
  clear -->|no| amb
  clear -->|yes| breaths["Count breaths for a minute:<br/>more than 25?"]
  breaths -->|yes| amb
  breaths -->|no| cnt["Count aloud in one breath:<br/>under 20 or 7 seconds?"]
  cnt -->|yes| amb
  cnt -->|no| soon["Seen today;<br/>ask for the cause"]
  click soon "/diagrams/breathlessness-history"
```

Point at a box to see the recommendation behind it.

The counting test is described in the source from other studies, not as a recommendation. Same-day care is general knowledge.
