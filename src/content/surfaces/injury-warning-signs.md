---
title: 'How did the accident happen?'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Some accidents are dangerous even when the person looks well.'
  topic: Emergencies and surgery
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Wounds and injuries' }]
  specialties: [Emergency medicine, Surgery]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    q1: [who-bec-2018/mech]
    q2: [who-bec-2018/mech]
    q3: [who-bec-2018/mech]
    high: [who-bec-2018/mech]
    low: none
    ask: [who-bec-2018/sample]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'How did the accident happen?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Injured person,<br/>may look well"] --> q1{"Hit by a vehicle, motorcycle,<br/>or no seat belt?"}
  q1 -->|yes| high["High risk: examine from head to toe,<br/>again and again; trauma centre"]
  q1 -->|no| q2{"Fall over 3 m, or twice<br/>the height of the child?"}
  q2 -->|yes| high
  q2 -->|no| q3{"Shot, stabbed, explosion, or fire<br/>in a closed room?"}
  q3 -->|yes| high
  q3 -->|no| low["Examine as the<br/>complaint asks"]
  high --> ask["Then allergies, medicines, illnesses,<br/>last meal, events"]
  low --> ask
```

Point at a box to see the recommendation behind it.

What follows a high risk (repeated examination, trauma centre) is general knowledge. Blood thinners and old age raise the risk also after small falls.
