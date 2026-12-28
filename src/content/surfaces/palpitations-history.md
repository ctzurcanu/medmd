---
title: 'Palpitations: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Let the patient tap the rhythm.'
  topic: Heart and circulation
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Palpitations' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [safp-palp-2022/ask]
    red: [safp-palp-2022/red]
    ref: [safp-palp-2022/red]
    feel: [safp-palp-2022/skip, safp-palp-2022/fast, safp-palp-2022/anx]
    ex: [safp-palp-2022/skip]
    ta: [safp-palp-2022/fast]
    an: [safp-palp-2022/anx]
    drug: [safp-palp-2022/drug]
    ecg: [safp-palp-2022/ecg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Palpitations: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:ref', to: heart, type: shown-on-body }
  - { from: 'box:ex', to: heart, type: shown-on-body }
  - { from: 'box:ta', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Palpitations: sudden or slow start, how long,<br/>how often, when? Tap the rhythm"] --> red{"Fainting, chest pain, breathless, heart<br/>disease, sudden death in the family?"}
  red -->|yes| ref["ECG now and<br/>heart specialist"]
  red -->|no| feel{"How does<br/>it feel?"}
  feel -->|skipped beat at rest| ex["Extra beats, most<br/>often harmless"]
  feel -->|"wings beating, sudden, very fast"| ta["Rapid rhythm: try to catch<br/>it on an ECG"]
  feel -->|"slow start, worry, tingling"| an["Anxiety; still look<br/>for other causes"]
  ex --> drug["Coffee, alcohol, nicotine, drugs,<br/>inhalers, cold remedies?"]
  ta --> drug
  an --> drug
  drug --> ecg["ECG for everyone;<br/>24–48 hour recording if unclear"]
```

Point at a box to see the recommendation behind it.

Tapping the rhythm and cold remedies come from [Approach to palpitations in primary care](https://pmc.ncbi.nlm.nih.gov/articles/PMC11321539/), Singapore Medical Journal 2024.
