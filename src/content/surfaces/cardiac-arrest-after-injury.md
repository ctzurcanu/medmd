---
title: 'Cardiac arrest after an injury'
license: cc-by-4.0
diagram:
  summary: 'Treat the cause first: bleeding, air, chest.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Heart arrest' }, { name: 'Wounds and injuries' }]
  specialties: [Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    med: [fphc-tca-2024/med]
    als: [fphc-tca-2024/med]
    bleed: [fphc-tca-2024/bleed, fphc-tca-2024/rev]
    air: [fphc-tca-2024/air]
    chest: [fphc-tca-2024/thor]
    vol: [fphc-tca-2024/blood, fphc-tca-2024/preg]
    pen: [fphc-tca-2024/open]
    open1: [fphc-tca-2024/open]
    rosc: none
    hosp: none
    stop: [fphc-tca-2024/stop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cardiac arrest after an injury' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
  - { from: 'box:chest', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Badly injured,<br/>no pulse"] --> med{"Medical cause more likely,<br/>such as a heart attack?"}
  med -->|yes| als["Usual<br/>resuscitation"]
  med -->|no| bleed["Stop bleeding: pressure,<br/>tourniquet, pelvic binder"]
  bleed --> air["Open the airway,<br/>oxygen"]
  air --> chest["Open both sides<br/>of the chest"]
  chest --> vol["Blood; pregnant: push<br/>the womb to the left"]
  vol --> pen{"Stab or shot<br/>in the chest?"}
  pen -->|yes| open1["Trained team: open the chest<br/>within minutes"]
  pen -->|no| rosc{"Pulse<br/>back?"}
  open1 --> rosc
  rosc -->|yes| hosp["Trauma centre<br/>now"]
  rosc -->|no| stop["All causes treated and heart still:<br/>stop together"]
```

Point at a box to see the recommendation behind it.

Several people do these steps at the same time, with chest compressions as far as they do not get in the way. For trained teams.
