---
title: "Epilepsy and the risk of sudden death during sleep"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When to discuss night supervision and how to reduce seizure risks."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Epilepsy" }, { name: "Sudden unexpected death in epilepsy" }]
  specialties: [Neurology, General practice]
  systems: [Nervous system]
  stages: [Prevention, Follow-up]
  patients: [Adults, Children, Adolescents]
  boxes:
    start: [who-mhgap-2023/EPI5]
    daily: [who-mhgap-2023/EPI5-prevention]
    night: [who-mhgap-2023/EPI5-night]
    priority: [who-mhgap-2023/EPI5, who-mhgap-2023/EPI5-night]
    consider: [who-mhgap-2023/EPI5]
    plan: [who-mhgap-2023/EPI5-night]
    train: [who-mhgap-2023/EPI5-night]
    mental: [who-mhgap-2023/EPI5-mental]
    help_: [who-mhgap-2023/EPI5-mental]
    watch: [who-mhgap-2023/EPI5-night]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Epilepsy and the risk of sudden death during sleep" }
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
  start["Person with epilepsy.<br/>Discuss sudden unexpected death<br/>in epilepsy and prevention"]
  start --> daily["Review adherence to seizure medicines.<br/>Avoid sleep loss, excess alcohol,<br/>recreational drugs and sleeping face down"]
  daily --> night{"Convulsive seizures<br/>during sleep?"}
  night -->|yes| priority["Give particular attention<br/>to night supervision"]
  night -->|no| consider["Consider night supervision<br/>as an option"]
  priority --> plan{"Which options might fit?"}
  consider --> plan
  plan -->|nearby support| watch["Discuss sharing a room<br/>or a listening device"]
  plan -->|regular checks| train["Train the person who will<br/>make the checks"]
  start --> mental["Look for mental health conditions"]
  mental -->|if present| help_["Arrange early care"]
```

Point at a box to see its supporting recommendation.

WHO makes a conditional recommendation for night supervision. The evidence comes from one observational study, so its effect on sudden unexpected death in epilepsy (SUDEP) is very uncertain.
