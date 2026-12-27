---
title: 'High blood pressure: targets and follow-up'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: Which blood pressure to aim for on drug treatment, and how often to follow up.
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Hypertension, mesh: D006973 }]
  icd11: [{ code: BA00, title: Essential hypertension }]
  specialties: [General practice, Cardiology, Nephrology, Nursing, Pharmacy]
  systems: [Cardiovascular system, Urinary system]
  stages: [Follow-up]
  patients: [Adults, Adults with diabetes, Adults with chronic kidney disease, Adults with cardiovascular disease]
  boxes:
    start: none
    cvd: [who-htn-2021/6b]
    risk: [who-htn-2021/6c]
    strict: [who-htn-2021/6b]
    suggested: [who-htn-2021/6c]
    usual: [who-htn-2021/6a]
    monthly: [who-htn-2021/7a]
    reached: [who-htn-2021/7a, who-htn-2021/7b]
    change: [who-htn-2021/7a]
    steady: [who-htn-2021/7b]
    team: [who-htn-2021/8]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'High blood pressure: targets and follow-up' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:cvd', to: heart, type: shown-on-body }
  - { from: 'box:cvd', to: brain, type: shown-on-body }
  - { from: 'box:risk', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start(["On drug treatment"]) --> cvd{"Known cardiovascular<br/>disease?"}
  cvd -->|yes| strict["Aim for systolic<br/>under 130"]
  cvd -->|no| risk{"High cardiovascular risk,<br/>diabetes or chronic<br/>kidney disease?"}
  risk -->|yes| suggested["Systolic under 130<br/>is suggested"]
  risk -->|no| usual["Aim for less<br/>than 140/90"]
  strict --> monthly["Follow up every month"]
  suggested --> monthly
  usual --> monthly
  monthly --> reached{"Target reached?"}
  reached -->|no| change["Review the treatment"]
  change --> monthly
  reached -->|yes| steady["Follow up every<br/>3 to 6 months"]
  monthly -.- team["Trained pharmacists and nurses<br/>may provide treatment, under<br/>protocols and a physician's oversight"]
```

Pressures are in mmHg. If the pressure rises above the target again, or a medicine changes, monthly follow-up starts again.

The diagram before this one is on starting treatment.
