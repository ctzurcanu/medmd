---
title: 'Many lasting symptoms without one cause'
license: us-public-domain
diagram:
  summary: 'Fatigue, pain and bowel trouble together.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic multisymptom illness' }, { name: 'Fibromyalgia' }, { name: 'Chronic fatigue syndrome' }]
  specialties: [General practice, Rheumatology]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [va-cmi-2021/def]
    ass: [va-cmi-2021/ass]
    oth: [va-cmi-2021/ass]
    tx: [va-cmi-2021/ass]
    all: [va-cmi-2021/cbt, va-cmi-2021/mind, va-cmi-2021/op]
    t: [va-cmi-2021/fms, va-cmi-2021/ibs, va-cmi-2021/cfs]
    fms: [va-cmi-2021/fms, va-cmi-2021/ns]
    ibs: [va-cmi-2021/ibs]
    cfs: [va-cmi-2021/cfs]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Many lasting symptoms without one cause' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Symptoms in several body<br/>systems for over 6 months"] --> ass["Listen, examine; few<br/>well-chosen tests"]
  ass --> oth{"Another<br/>diagnosis?"}
  oth -->|yes| tx["Treat it"]
  oth -->|no| all["Cognitive therapy, mindfulness;<br/>no long-term opioids"]
  all --> t{"What stands out?"}
  t -->|widespread pain| fms["Exercise, yoga, acupuncture;<br/>SNRI or pregabalin"]
  t -->|bowel| ibs["Rifaximin or linaclotide<br/>by type"]
  t -->|fatigue| cfs["No stimulants"]
```

Point at a box to see the recommendation behind it.

The guideline was written for veterans; many of them became ill after deployment. For bowel complaints alone see [irritable bowel syndrome](../irritable-bowel-syndrome/).
