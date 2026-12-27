---
title: 'At home after a caesarean'
license: cc-by-4.0
diagram:
  summary: 'Wound care and danger signs.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cesarean section' }]
  specialties: [Obstetrics]
  systems: [Reproductive system, Skin]
  stages: [Follow-up]
  patients: [Women]
  boxes:
    start: [rw-caes-2023/who]
    dang: [rw-caes-2023/day]
    now: [rw-caes-2023/day]
    wound: [rw-caes-2023/day]
    soon: [rw-caes-2023/day]
    care: [rw-caes-2023/dress]
    vis: [rw-caes-2023/visit]
    mood: [rw-caes-2023/mood]
    help: [rw-caes-2023/mood]
    r2: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'At home after a caesarean' }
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
  start["Going home after a caesarean:<br/>show wound care"] --> dang{"Heavy bleeding, fever, fits, bad headache,<br/>breathless, painful swollen leg?"}
  dang -->|yes| now["Hospital<br/>today"]
  dang -->|no| wound{"Wound red, warm,<br/>open or with pus?"}
  wound -->|yes| soon["Health centre today<br/>or tomorrow"]
  wound -->|no| care["Clean hands, new dressing daily;<br/>shower, no bath for 2 weeks"]
  care --> vis["Visits: 2 days, 1–2 weeks,<br/>6 weeks"]
  vis --> mood{"Sad or afraid for<br/>2 weeks or more?"}
  mood -->|yes| help["Talk to the midwife or doctor;<br/>there is good help"]
  mood -->|no| r2["Lift only the baby;<br/>talk about contraception"]
```

Point at a box to see the recommendation behind it.

Which signs mean today, lifting and contraception are partly general knowledge. Thoughts of harming yourself or the baby: help now.
