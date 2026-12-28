---
title: 'Tests for chromosomes before birth'
license: cc-by-nc-4.0
diagram:
  summary: 'Your choice: from the blood test to the certain test.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Prenatal diagnosis' }]
  specialties: [Obstetrics]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Pregnant women]
  boxes:
    start: none
    want: none
    no1: [ksmfm-screen-2021/ntd]
    scan: [ksmfm-screen-2021/nt]
    abn: [ksmfm-screen-2021/diag]
    scr: [ksmfm-screen-2021/nt, ksmfm-screen-2021/integ, ksmfm-screen-2021/dna]
    res: [ksmfm-screen-2021/high]
    low: [ksmfm-screen-2021/ntd]
    diag: [ksmfm-screen-2021/diag, ksmfm-screen-2021/amnio, ksmfm-screen-2021/high]
    talk: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tests for chromosomes before birth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Early pregnancy: explain<br/>what can be tested"] --> want{"Does she<br/>want a test?"}
  want -->|no| no1["Usual ultrasound<br/>at 18–22 weeks"]
  want -->|yes| scan["Ultrasound at 11–13 weeks<br/>with neck measurement"]
  scan --> abn{"Something<br/>abnormal?"}
  abn -->|no| scr["Blood test of hormones,<br/>or fetal DNA from 10 weeks"]
  scr --> res{"Risk?"}
  res -->|low| low["Ultrasound at 18–22 weeks,<br/>open spine test"]
  res -->|high| diag["Certain test: placenta at 11–13 weeks,<br/>or amniotic fluid from 15"]
  abn -->|yes| diag
  diag --> talk["Talk about the result;<br/>time to decide"]
```

Point at a box to see the recommendation behind it.

The weeks of the certain tests and of the ultrasound are general knowledge. A high risk in a blood test is often a false alarm.
