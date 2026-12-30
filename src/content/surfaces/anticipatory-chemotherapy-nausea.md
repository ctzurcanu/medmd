---
title: "Nausea before a repeat chemotherapy visit"
license: nci-text
diagram:
  summary: "Recognise conditioned nausea and consider early behavioural treatment."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Anticipatory nausea and vomiting" }]
  specialties: [Oncology, Psychology]
  systems: [Digestive system, Nervous system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-nausea-hp/conditioning]
    triggers: [nci-nausea-hp/conditioning]
    prevent: [nci-nausea-hp/prevention]
    refer: [nci-nausea-hp/behaviour]
    methods: [nci-nausea-hp/behaviour]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nausea before a repeat chemotherapy visit" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Repeat chemotherapy visit"] --> triggers{"Nausea before infusion<br/>linked to familiar cues?"}
  triggers -->|yes| refer["Consider anticipatory nausea<br/>and early psychological referral"]
  refer --> methods["Discuss desensitisation, hypnosis<br/>or relaxation with imagery"]
  triggers -->|no| prevent["Prevent acute and delayed nausea<br/>with each cycle"]
  methods --> prevent
```

Point at a box to see its supporting recommendation.

Most antiemetics have limited benefit once anticipatory nausea is established. See also [prevention during chemotherapy](../nausea-chemotherapy/).
