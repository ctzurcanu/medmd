---
title: 'Antibiotics before surgery'
license: za-ndoh
diagram:
  summary: 'Who needs one dose, and which.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Surgical wound infection' }]
  specialties: [Surgery, Anaesthesia]
  systems: [Skin, Immune system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [za-proph/a]
    dirty: [za-proph/b]
    full: [za-proph/b]
    need: [za-proph/a]
    none: [za-proph/a]
    al: [za-proph/f]
    clin: [za-proph/f]
    cef: [za-proph/c, za-proph/d, za-proph/e]
    long: [za-proph/g]
    again: [za-proph/g]
    stop: [za-proph/h]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Antibiotics before surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Planned<br/>operation"] --> dirty{"Wound already<br/>dirty or infected?"}
  dirty -->|yes| full["Full treatment"]
  dirty -->|no| need{"Opens gut, airway, genital or urinary<br/>tract, or places an implant?"}
  need -->|no| none["No antibiotic"]
  need -->|yes| al{"Severe penicillin<br/>allergy?"}
  al -->|no| cef["Cefazolin within the hour<br/>before; add by site"]
  al -->|yes| clin["Clindamycin, with or<br/>without gentamicin"]
  cef --> long{"Over 4 hours or<br/>1.5 l blood lost?"}
  clin --> long
  long -->|yes| again["Another dose"]
  long -->|no| stop["Stop after<br/>surgery"]
  again --> stop
```

Point at a box to see the recommendation behind it.

Metronidazole is added for bowel, bile duct, lung, mouth, urinary and gynaecological surgery, and azithromycin for a caesarean. Clindamycin is repeated after 6 hours. Most "penicillin allergies" are not real: see [penicillin allergy](../penicillin-allergy-label/).
