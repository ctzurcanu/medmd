---
title: 'Iron deficiency in pregnancy'
license: cc-by-4.0
diagram:
  summary: 'When to test, tablets, and iron by vein.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Iron deficiency anaemia' }]
  specialties: [Obstetrics, General practice]
  systems: [Reproductive system]
  stages: [Screening, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [febrasgo-pbm-2026/scr]
    low: [febrasgo-pbm-2026/def]
    again: [febrasgo-pbm-2026/scr]
    sev: [febrasgo-pbm-2026/iv]
    oral: [febrasgo-pbm-2026/oral]
    ivi: [febrasgo-pbm-2026/iv]
    resp: [febrasgo-pbm-2026/iv]
    post: [febrasgo-pbm-2026/post]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Iron deficiency in pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Blood count and ferritin at first visit,<br/>24 to 28 weeks and<br/>after 32 weeks"] --> low{"Ferritin below<br/>30 µg/l?"}
  low -->|no| again["Test again at<br/>the next point"]
  low -->|yes| sev{"Haemoglobin below 9 g/dl<br/>or after 34 weeks?"}
  sev -->|no| oral["Iron tablets, 60 to 120 mg<br/>a day or every<br/>other day"]
  sev -->|yes| ivi["Iron by vein, after the<br/>first trimester"]
  oral --> resp{"Tolerated and working<br/>after 2 to 4 weeks?"}
  resp -->|no| ivi
  resp -->|yes| post["Continue; check again 4 to 6<br/>weeks after birth"]
  ivi --> post
```

Point at a box to see the recommendation behind it.

Anaemia in pregnancy is a haemoglobin below 11 g/dl, or below 10.5 g/dl in the second trimester. See also [iron deficiency anaemia](../iron-deficiency-anaemia/).
