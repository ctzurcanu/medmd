---
title: 'Fever after a tick bite'
license: cdc-public-domain
diagram:
  summary: 'Doxycycline on suspicion, at every age.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rocky Mountain spotted fever' }, { name: 'Anaplasmosis' }]
  specialties: [Infectious diseases, Emergency medicine, General practice]
  systems: [Immune system, Skin]
  stages: [Treatment]
  patients: [Adults, Children, Pregnant women]
  boxes:
    start: [cdc-rmsf-2025/pro]
    sym: [cdc-rmsf-2025/pro]
    watch: [cdc-rmsf-2025/pro]
    al: [cdc-rmsf-2025/all, cdc-anaplasmosis-2026/alt]
    dox: [cdc-rmsf-2025/now, cdc-rmsf-2025/dose, cdc-rmsf-2025/preg, cdc-rmsf-2025/sul]
    spec: [cdc-rmsf-2025/all, cdc-anaplasmosis-2026/alt]
    resp: [cdc-anaplasmosis-2026/resp]
    dur: [cdc-rmsf-2025/dur, cdc-anaplasmosis-2026/dur]
    re: [cdc-anaplasmosis-2026/resp]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever after a tick bite' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tick bite or<br/>tick area"] --> sym{"Fever, rash or headache<br/>within 2 weeks?"}
  sym -->|no| watch["No antibiotic;<br/>watch for 2 weeks"]
  sym -->|yes| al{"Life-threatening allergy<br/>to doxycycline?"}
  al -->|no| dox["Doxycycline now, without<br/>waiting for tests"]
  al -->|yes| spec["Infectious disease<br/>specialist"]
  dox --> resp{"Better within<br/>48 hours?"}
  resp -->|yes| dur["Spotted fever: 5–7 days or more.<br/>Anaplasmosis: 10–14 days"]
  resp -->|no| re["Think of other<br/>illnesses"]
```

Point at a box to see the recommendation behind it.

This is about illnesses carried by ticks in North America. Children under 8 and pregnant women get doxycycline too when spotted fever is suspected.
