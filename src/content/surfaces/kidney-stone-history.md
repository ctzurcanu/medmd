---
title: 'Kidney stone: what to ask'
license: us-government-work
diagram:
  summary: 'The pain now, then why the stone came.'
  topic: Kidneys and urinary tract
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Kidney calculi' }, { name: 'Renal colic' }]
  specialties: [Urology, General practice, Emergency medicine]
  systems: [Urinary system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    pain: [niddk-stones-2017/sym]
    before_: [niddk-stones-2017/cond]
    ill: [niddk-stones-2017/cond]
    fam_: [niddk-stones-2017/fam]
    eat: [niddk-stones-2017/food]
    test_: [niddk-stones-2017/test]
    red: none
    em: none
    pills: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kidney stone: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ureters, label: Ureters, latin: 'ureteres', select: ['TA98URETER:A08.2.01.001'], view: front, around: [skeletal, urinary] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:pain', to: ureters, type: shown-on-body }
  - { from: 'box:ill', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  pain["Waves of pain in the side,<br/>down to the groin? Blood in urine?"] --> red{"Fever, no urine, one kidney,<br/>or pregnant?"}
  red -->|yes| em["Hospital<br/>now"]
  red -->|no| before_["Stones before? How many,<br/>what kind, removed how?"]
  before_ --> ill["Gout, bowel disease or operation,<br/>overactive parathyroid, infections?"]
  ill --> fam_["Stones in<br/>the family?"]
  fam_ --> eat["How much do you drink?<br/>Salt, meat, spinach, nuts?"]
  eat --> pills["Vitamin C, vitamin D,<br/>calcium, water tablets?"]
  pills --> test_["Urine and blood tests,<br/>picture; catch the stone"]
  click test_ "/diagrams/kidney-stone-prevention"
```

Point at a box to see the recommendation behind it.

The source names only the topics. The danger signs and the examples of illnesses, foods and pills are general knowledge.
