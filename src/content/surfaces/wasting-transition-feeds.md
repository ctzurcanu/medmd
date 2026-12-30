---
title: 'Moving from therapeutic milk to ready-to-use food'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Two ways to manage incomplete intake in hospital and a separate check for children gaining rapidly on F-100.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/5.1, who-wasting-2023/5.2, who-wasting-2023/5.3]
    milk: [who-wasting-2023/5.2, who-wasting-2023/5.3]
    fast: [who-wasting-2023/5.3]
    ready: [who-wasting-2023/5.2]
    wait: [who-wasting-2023/5.2]
    offer: [who-wasting-2023/5.2, who-wasting-2023/5.2-options]
    option: [who-wasting-2023/5.2-options]
    top: [who-wasting-2023/5.2-options]
    trial: [who-wasting-2023/5.2-options]
    retry: [who-wasting-2023/5.2-options]
    check: [who-wasting-2023/5.2, who-wasting-2023/5.3]
    transfer: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Moving from therapeutic milk to ready-to-use food' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Inpatient recovery at 6–59 months<br/>after severe wasting or oedema"] --> milk{"Current milk?"}
  milk -->|F-100| fast["Once gaining rapidly, change to<br/>ready-to-use therapeutic food"]
  milk -->|F-75| ready{"Stable, appetite back<br/>and oedema reduced?"}
  ready -->|no| wait(["Continue stabilisation<br/>and reassess"])
  ready -->|yes| offer["Offer therapeutic food and water<br/>Transition over 2–3 days"]
  offer --> option{"Which supervised<br/>approach?"}
  option -->|top up| top["Make up shortfalls with F-75<br/>as food intake increases"]
  option -->|trial| trial{"Takes at least half<br/>in the first 12 hours?"}
  trial -->|no| retry["Return to F-75<br/>Retry in 1–2 days"]
  retry --> ready
  trial -->|yes| check["Confirm adequate intake"]
  top --> check
  fast --> check
  check --> transfer(["Check transfer readiness"])
  click transfer "/diagrams/severe-wasting-transfer"
```

During the transition from F-75 aim for 100–135 kcal/kg/day and offer water freely. Acute or persistent diarrhoea alone does not rule out ready-to-use therapeutic food. Reassess fluid losses separately.
