---
title: 'Starting the pill, patch or ring'
license: cdc-public-domain
diagram:
  summary: 'Blood pressure, pregnancy check and first days.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system, Cardiovascular system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [cdc-spr-chc-2024/bp]
    bp: [cdc-spr-chc-2024/bp]
    no: [cdc-spr-chc-2024/bp, cdc-spr-chc-2024/post]
    cert: [cdc-spr-chc-2024/start, cdc-spr-notpreg-2024/crit]
    unc: [cdc-spr-chc-2024/unc, cdc-spr-notpreg-2024/non]
    day: [cdc-spr-chc-2024/five]
    go: [cdc-spr-chc-2024/five]
    back: [cdc-spr-chc-2024/five]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Starting the pill, patch or ring' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:cert', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Wants a combined<br/>pill, patch or ring"] --> bp{"Blood pressure 140/90 or more,<br/>vascular disease, or under<br/>21 days after a birth?"}
  bp -->|yes| no["Look at<br/>other methods"]
  bp -->|no| cert{"Reasonably certain<br/>not pregnant?"}
  cert -->|no| unc["Can usually start; pregnancy test<br/>after 2–4 weeks"]
  cert -->|yes| day{"Within 5 days of the<br/>start of a period?"}
  day -->|yes| go["Start today;<br/>protected at once"]
  day -->|no| back["Start today; condoms<br/>for 7 days"]
  unc --> back
```

Point at a box to see the recommendation behind it.

Check eligibility for [migraine with aura](../mec-headaches/), [previous blood clots](../mec-thrombosis/) and [high blood pressure](../mec-hypertension/). See also [ruling out pregnancy](../ruling-out-pregnancy/).
