---
title: 'Prostate cancer screening with PSA'
license: uspstf
diagram:
  summary: 'Decide whether to measure prostate-specific antigen after discussing the small potential benefit, biopsy, overdiagnosis and treatment effects.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Prostate cancer' }]
  specialties: [General practice, Urology]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Men]
  boxes:
    start: [uspstf-prostate-2018/scope]
    age: [uspstf-prostate-2018/choice, uspstf-prostate-2018/older]
    other: [uspstf-prostate-2018/scope]
    stop: [uspstf-prostate-2018/older]
    review: [uspstf-prostate-2018/choice]
    trade: [uspstf-prostate-2018/risk, uspstf-prostate-2018/harm]
    pref: [uspstf-prostate-2018/choice]
    offer: [uspstf-prostate-2018/choice]
    defer: [uspstf-prostate-2018/choice]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Prostate cancer screening with PSA' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["No symptoms or past prostate cancer"] --> age{"Age in years?"}
  age -->|Under 55| other(["Outside these graded age bands"])
  age -->|70 or older| stop(["Do not screen with PSA"])
  age -->|55 to 69| review["Review family history, race,<br/>other illness and priorities"]
  review --> trade["Discuss the small chance of<br/>preventing death and the risks<br/>of biopsy and overtreatment"]
  trade --> pref{"Does the patient<br/>want screening?"}
  pref -->|Yes| offer(["Offer periodic PSA testing"])
  pref -->|No or undecided| defer(["Do not order a screening PSA"])
```

For 1,000 men screened from ages 55 to 69, around 1 to 2 prostate cancer deaths and 3 cases of spread may be prevented over about 13 years. Discuss how the person weighs that possibility against incontinence or erectile dysfunction after treatment.
