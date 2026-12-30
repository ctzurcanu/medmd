---
title: "Nausea after trauma"
license: us-government-work
diagram:
  summary: "Check aspiration risk after recent surgery and identify when gastric decompression may be needed."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Nausea" }, { name: "Trauma" }]
  specialties: [Emergency medicine, Surgery, Anaesthesia]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-pain-2021/p12-nausea]
    recent: [jts-pain-2021/p12-aspiration]
    risk: [jts-pain-2021/p12-aspiration]
    distend: [jts-pain-2021/p12-distension]
    treat: [jts-pain-2021/p12-nausea, jts-pain-2021/p12-distension]
    both: [jts-pain-2021/p12-distension]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nausea after trauma" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, select: ['ZA:Stomach'], view: front }
links:
  - { from: 'box:distend', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult reports nausea after trauma"] --> recent{"Recent emergency general<br/>anaesthesia or abdominal surgery?"}
  recent -->|yes| risk["Address aspiration risk<br/>before giving medication"]
  recent -->|no| distend{"Suspect gastric distension<br/>or obstruction?"}
  risk --> distend
  distend -->|no| treat["Treat nausea promptly<br/>with an antiemetic"]
  distend -->|yes| both["Add nasogastric decompression<br/>to antiemetic treatment"]
```

Point at a box to see its supporting recommendation.

The Joint Trauma System includes both functional and mechanical obstruction. For prevention around an operation, see [nausea and vomiting after surgery](../vomiting-after-surgery/).
