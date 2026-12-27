---
title: 'Early loss of ovarian function (before 40)'
license: cc-by-4.0
diagram:
  summary: 'The two criteria, the search for a cause, and hormone therapy until the usual age of menopause.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Primary ovarian insufficiency' }]
  specialties: [Gynaecology, Endocrinology]
  systems: [Reproductive system, Endocrine system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Women]
  boxes:
    start: [eshre-poi-2024/ask]
    preg: [eshre-poi-2024/preg]
    crit: [eshre-poi-2024/crit]
    rep: [eshre-poi-2024/crit, eshre-poi-2024/amh]
    dx: [eshre-poi-2024/crit]
    tests: [eshre-poi-2024/gen, eshre-poi-2024/imm, eshre-poi-2024/tsh]
    dxa: [eshre-poi-2024/dxa]
    ht: [eshre-poi-2024/ht, eshre-poi-2024/prog]
    year: [eshre-poi-2024/year]
    wish: [eshre-poi-2024/contra, eshre-poi-2024/egg]
    egg: [eshre-poi-2024/egg]
    con: [eshre-poi-2024/contra]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Early loss of ovarian function (before 40)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:dx', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Under 40, no periods or irregular<br/>cycles, or low oestrogen symptoms"] --> preg["Exclude pregnancy;<br/>ask about hormones"]
  preg --> crit{"4 months of disordered cycles<br/>and FSH above 25 IU/l?"}
  crit -->|unclear| rep["Repeat FSH in 4 to 6 weeks;<br/>AMH may help"]
  crit -->|yes| dx["Premature ovarian<br/>insufficiency"]
  dx --> tests["Chromosomes, FMR1, TSH,<br/>21-hydroxylase antibodies"]
  dx --> dxa["Bone density"]
  dx --> ht["Hormone therapy until the usual<br/>age of menopause"]
  ht --> year["Every year: blood pressure,<br/>weight, smoking"]
  year --> wish{"Pregnancy<br/>wanted?"}
  wish -->|yes| egg["Egg donation is an<br/>established option"]
  wish -->|no| con["Contraception: the ovaries<br/>may become active"]
```

Point at a box to see the recommendation behind it.

Oestrogen comes with a progestogen for every woman who has a uterus. Women whose ovaries were both removed before 40 need no further tests for the diagnosis.
