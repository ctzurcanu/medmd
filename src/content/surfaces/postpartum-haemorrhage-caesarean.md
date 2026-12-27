---
title: 'Heavy bleeding at caesarean birth'
license: cc-by-3.0-igo
diagram:
  summary: 'When to act and what the team does first.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Postpartum haemorrhage' }]
  specialties: [Obstetrics, Anaesthesia, Midwifery]
  systems: [Reproductive system, Blood]
  stages: [Diagnosis, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [pph-caesarean-2024/meas]
    trig: [pph-caesarean-2024/trig]
    watch: [pph-caesarean-2024/meas]
    act: [pph-caesarean-2024/team]
    oxy: [pph-caesarean-2024/oxy]
    txa: [pph-caesarean-2024/txa]
    mass: [pph-caesarean-2024/mass]
    stop: [pph-caesarean-2024/oxy]
    obs: [pph-caesarean-2024/meas]
    add: [pph-caesarean-2024/oxy, pph-caesarean-2024/indiv]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heavy bleeding at caesarean birth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:mass', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Caesarean birth: measure<br/>blood loss"] --> trig{"500 ml and still bleeding,<br/>or unstable?"}
  trig -->|no| watch["Keep measuring"]
  trig -->|yes| act["Call it out; act<br/>all together"]
  act --> oxy["Oxytocin infusion,<br/>or raise the dose"]
  act --> txa["Tranexamic acid 1 g<br/>over 10 minutes"]
  act --> mass["Uterine massage for atony<br/>or placental cause"]
  oxy --> stop{"Bleeding<br/>stopped?"}
  txa --> stop
  mass --> stop
  stop -->|yes| obs["Go on observing"]
  stop -->|no| add["Add another uterotonic; treat<br/>the cause by surgery"]
```

Point at a box to see the recommendation behind it.


