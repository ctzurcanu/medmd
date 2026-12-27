---
title: 'Systemic sclerosis: Raynaud and finger ulcers'
license: cc-by-nc-4.0
diagram:
  summary: 'Vasodilators step by step, and when it is an emergency.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Systemic sclerosis' }, { name: 'Raynaud phenomenon' }, { name: 'Digital ulcers' }]
  specialties: [Rheumatology]
  systems: [Cardiovascular system, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    crit: [bsr-ssc-2024/crit]
    em: [bsr-ssc-2024/crit]
    ulc: [bsr-ssc-2024/ulc]
    ccb: [bsr-ssc-2024/ccb]
    ref: [bsr-ssc-2024/pde]
    pde: [bsr-ssc-2024/ulc, bsr-ssc-2024/wound]
    bos: [bsr-ssc-2024/ulc, bsr-ssc-2024/ulc2]
    sym: [bsr-ssc-2024/symp]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Systemic sclerosis: Raynaud and finger ulcers' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Raynaud in<br/>systemic sclerosis"] --> crit{"New tissue death or<br/>critical ischaemia?"}
  crit -->|yes| em["Emergency: assess<br/>within 48 hours"]
  crit -->|no| ulc{"Finger ulcers?"}
  ulc -->|no| ccb["Calcium channel blocker or<br/>other vasodilator"]
  ccb -->|not enough| ref["Sildenafil or tadalafil, or<br/>intravenous prostanoid"]
  ulc -->|yes| pde["Sildenafil or tadalafil, with<br/>specialist wound care"]
  pde -->|not enough| bos["Bosentan; prostanoid or<br/>antiplatelet may be<br/>considered"]
  bos -->|returns at one site| sym["Palmar sympathectomy<br/>may be considered"]
```

Point at a box to see the recommendation behind it.


