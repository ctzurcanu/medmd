---
title: "Brief intervention for cannabis or stimulant use"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Personal feedback, follow-up and when to consider specialist care after a brief intervention."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Substance-related disorders" }, { name: "Cannabis use disorder" }, { name: "Cocaine use disorder" }, { name: "Amphetamine use disorder" }]
  specialties: [Addiction medicine, General practice, Psychiatry]
  systems: [Nervous system, Mental health]
  stages: [Screening, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [who-mhgap-2023/DRU1-scope]
    screen: [who-mhgap-2023/DRU1.1, who-mhgap-2023/DRU1.2, who-mhgap-2023/DRU1-scope]
    advice: [who-mhgap-2023/DRU1.1, who-mhgap-2023/DRU1.2]
    follow: [who-mhgap-2023/DRU1.1, who-mhgap-2023/DRU1.2]
    response: [who-mhgap-2023/DRU1.3]
    referral: [who-mhgap-2023/DRU1.3]
    support: [who-mhgap-2023/DRU1.1, who-mhgap-2023/DRU1.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Brief intervention for cannabis or stimulant use" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult using cannabis or stimulants<br/>without a prescription"]
  start --> screen["Offer screening by asking questions.<br/>Plan access to further care"]
  screen --> advice["Offer at least one brief session.<br/>Give personal feedback and discuss<br/>cutting down or stopping"]
  advice --> follow["Offer follow-up"]
  follow --> response{"Hazardous use or a use disorder<br/>persisting despite the intervention?"}
  response -->|yes| referral["Consider specialist referral"]
  response -->|no| support["Offer ongoing support<br/>at follow-up"]
```

Point at a box to see its supporting recommendation.

Stimulants here include cocaine and amphetamine-type drugs. This is a brief intervention after use comes to light. For treatment options in established dependence, see [cannabis and stimulant use disorders](../stimulant-cannabis-use-disorder/).
