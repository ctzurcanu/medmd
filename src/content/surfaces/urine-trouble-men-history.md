---
title: 'Weak stream, up at night: what to ask a man'
license: us-government-work
diagram:
  summary: 'Not always the prostate: ask about pills and drinks.'
  topic: Kidneys and urinary tract
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Lower urinary tract symptoms' }, { name: 'Prostatic hyperplasia' }]
  specialties: [Urology, General practice]
  systems: [Urinary system]
  stages: [Diagnosis]
  patients: [Men]
  boxes:
    red: [niddk-prostate-2024/urg]
    em: [niddk-prostate-2024/urg]
    flow: [niddk-prostate-2024/sym]
    hold: [niddk-prostate-2024/sym]
    pill: [niddk-prostate-2024/med]
    drink: [niddk-prostate-2024/ask]
    past: [niddk-prostate-2024/ask]
    since: none
    nerve: none
    neu: none
    next_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Weak stream, up at night: what to ask a man' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:flow', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  red{"Cannot pass urine, fever,<br/>blood, or great pain?"} -->|yes| em["Care today"]
  red -->|no| flow["Hard to start, weak, stops,<br/>dribbles after?"]
  flow --> hold["Often, sudden, how many<br/>times at night?"]
  hold --> since["Since when? How much<br/>does it trouble you?"]
  since --> pill["Cold or allergy tablets, water tablets,<br/>antidepressants, calming pills?"]
  pill --> drink["What do you drink after supper?<br/>Coffee, alcohol?"]
  drink --> past["Infections, operations, diabetes,<br/>prostate disease in the family?"]
  past --> nerve{"Also numb, weak legs, bowel<br/>or erection trouble?"}
  nerve -->|yes| neu["Think of<br/>the nerves"]
  nerve -->|no| next_["Examination,<br/>urine test"]
  click next_ "/diagrams/enlarged-prostate"
  click neu "/diagrams/bladder-and-nerve-signs"
```

Point at a box to see the recommendation behind it.

The question on nerves comes from another source, see that diagram.
