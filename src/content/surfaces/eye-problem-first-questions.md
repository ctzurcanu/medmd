---
title: 'Eye problem: who must go today?'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'For the health worker who sees the patient first.'
  topic: Skin and allergy
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Eye diseases' }, { name: 'Primary health care' }]
  specialties: [General practice, Ophthalmology, Emergency medicine]
  systems: [Sense organs]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [who-afro-eye-2018/open]
    kind: [who-afro-eye-2018/open]
    inj_: [who-afro-eye-2018/inj]
    loss_: [who-afro-eye-2018/loss]
    red_: [who-afro-eye-2018/red]
    lump_: [who-afro-eye-2018/lump]
    baby_: [who-afro-eye-2018/baby]
    urg: none
    ref: none
    treat_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Eye problem: who must go today?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Why did you come?<br/>Which eye?"] --> kind{"What is<br/>the problem?"}
  kind -->|sees less| loss_{"Suddenly?"}
  kind -->|red| red_{"More than<br/>mild pain?"}
  kind -->|lump or swelling| lump_{"On the eyeball, or the<br/>whole eye or lid swollen?"}
  kind -->|injury| inj_{"Burn, open eye, or<br/>sees differently?"}
  kind -->|"baby, small child"| baby_{"Pus under 3 months, odd look,<br/>does not follow a face?"}
  loss_ -->|yes| urg["Refer<br/>today"]
  loss_ -->|slowly| ref["Refer, not<br/>urgent"]
  red_ -->|yes| urg
  red_ -->|no| treat_["Treat; refer if not<br/>better in 2 days"]
  lump_ -->|yes| urg
  lump_ -->|no| treat_
  inj_ -->|yes| urg
  inj_ -->|no| treat_
  baby_ -->|yes| urg
  baby_ -->|no| treat_
  click red_ "/diagrams/red-eye-history"
```

Point at a box to see the recommendation behind it.

Rinse a chemical burn with much water at once, before the way to hospital: general knowledge.
