---
title: 'Umbilical cord clamping and newborn breathing'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How the immediate need for ventilation affects the first minute after birth.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Newborn care' }, { name: 'Iron deficiency' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Newborns]
  boxes:
    start: [who-nutrition-2019/1A-delay]
    need: [who-nutrition-2019/1A-breathing]
    wait: [who-nutrition-2019/1A-delay]
    move: [who-nutrition-2019/1A-breathing]
    cut: [who-nutrition-2019/1A-breathing]
    ventilate: [who-nutrition-2019/1A-breathing]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Umbilical cord clamping and newborn breathing' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Birth at term or preterm<br/>Dry and assess breathing"] --> need{"Needs immediate<br/>ventilation?"}
  need -->|no| wait(["Continue newborn care<br/>Wait at least one minute<br/>before clamping"])
  need -->|yes| move{"Must the baby be moved<br/>to ventilate effectively?"}
  move -->|yes| cut(["Clamp and cut promptly<br/>Start ventilation without delay"])
  move -->|no| ventilate(["Begin effective ventilation now<br/>with the cord intact if feasible"])
```

Effective resuscitation takes priority. The timing recommendation applies to both vaginal and caesarean births. Follow the neonatal team’s resuscitation protocol.
