---
title: "When weight rises again after reaching a goal"
license: cc-by-4.0
diagram:
  summary: "Monitor after weight loss and recognise the New Zealand guideline’s trigger for restarting the agreed programme."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Overweight" }]
  specialties: [General practice, Nutrition]
  systems: [Endocrine system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p31self]
    plan: [nz-adult-weight-2017/p31self]
    contact: [nz-adult-weight-2017/p31contact]
    gain: [nz-adult-weight-2017/p31restart]
    restart: [nz-adult-weight-2017/p31restart]
    special: [nz-adult-weight-2017/p31specific]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When weight rises again after reaching a goal" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult has reached the agreed<br/>weight loss goal"] --> plan["Agree on self-monitoring<br/>such as a weekly weight check"]
  plan --> contact["Keep regular contact<br/>Track BMI and waist size"]
  contact --> gain{"Weight up 1.5–2 kg<br/>above the agreed goal?"}
  gain -->|threshold reached| restart["Restart the agreed programme promptly"]
  gain -->|below threshold| contact
  start -->|medicines or bariatric surgery| special["Continue treatment-specific<br/>follow-up as well"]
```

Point at a box to see its supporting recommendation.

The trigger in New Zealand’s 2017 maintenance guidance refers to the individual goal weight. The plan should also address the person’s ongoing support needs.
