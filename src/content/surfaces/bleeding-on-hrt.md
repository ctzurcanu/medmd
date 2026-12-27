---
title: 'Bleeding on menopausal hormone therapy'
license: cc-by-4.0
diagram:
  summary: 'When to wait, when to scan and biopsy.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Abnormal uterine bleeding' }, { name: 'Menopause' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: none
    when: [febrasgo-hrt-bleeding-2025/early, febrasgo-hrt-bleeding-2025/risk]
    wait: [febrasgo-hrt-bleeding-2025/early]
    us: [febrasgo-hrt-bleeding-2025/struct]
    thick: [febrasgo-hrt-bleeding-2025/et]
    bx: [febrasgo-hrt-bleeding-2025/et]
    adj: [febrasgo-hrt-bleeding-2025/adj]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bleeding on menopausal hormone therapy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:us', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Unscheduled bleeding on<br/>hormone therapy"] --> when{"Over 6 months, after a dry<br/>spell, heavy, or<br/>cancer risks?"}
  when -->|no| wait["Expected at first:<br/>watch"]
  when -->|yes| us["Transvaginal ultrasound"]
  us --> thick{"Endometrium above 4 mm (continuous)<br/>or 7 mm (sequential)?"}
  thick -->|yes| bx["Biopsy, preferably<br/>by hysteroscopy"]
  thick -->|no| adj["Adjust dose, route, progestogen<br/>or regimen"]
  bx -->|no disease| adj
```

Point at a box to see the recommendation behind it.

One major risk factor, or two minor ones, is reason enough to investigate.
