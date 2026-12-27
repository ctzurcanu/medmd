---
title: 'Depression and anxiety around birth'
license: cc-by-4.0
diagram:
  summary: 'From talking to medicine, and what cannot wait.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Perinatal depression' }, { name: 'Perinatal anxiety' }]
  specialties: [Psychiatry, Obstetrics]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Pregnant women, Women]
  boxes:
    start: none
    red: none
    now: none
    bip: [canmat-perinatal-2024/sleep]
    bipo: [canmat-perinatal-2024/sleep, canmat-perinatal-2024/lith]
    sev: [canmat-perinatal-2024/psy, canmat-perinatal-2024/med]
    mild: [canmat-perinatal-2024/psy, canmat-perinatal-2024/cbt]
    strong: [canmat-perinatal-2024/med]
    ok: none
    on: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Depression and anxiety around birth' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Low mood or fear in pregnancy<br/>or the year after birth"] --> red{"Voices, confusion, thoughts of<br/>harming self or baby?"}
  red -->|yes| now["Emergency care now;<br/>do not leave alone"]
  red -->|no| bip{"Ever a time of<br/>mania?"}
  bip -->|yes| bipo["Specialist; protect sleep;<br/>lithium with checks of the baby"]
  bip -->|no| sev{"How<br/>severe?"}
  sev -->|mild to moderate| mild["Support, sleep, then psychological<br/>treatment (CBT)"]
  sev -->|severe| strong["Antidepressant with<br/>psychological treatment"]
  mild --> ok{"Better in<br/>some weeks?"}
  ok -->|no| strong
  ok -->|yes| on["Go on; plan for<br/>the next pregnancy"]
```

Point at a box to see the recommendation behind it.

The emergency box is general knowledge. Do not stop an antidepressant suddenly because of pregnancy: ask first.
