---
title: "When to consider switching opioids for cancer pain"
license: nci-text
diagram:
  summary: "Review toxicity, pain relief and whether the current formulation still fits the patient’s needs."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cancer pain" }]
  specialties: [Oncology, Palliative care]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-pain-hp/causes]
    symptoms: [nci-pain-hp/causes]
    toxicity: [nci-pain-hp/toxicity]
    rotate: [nci-pain-hp/toxicity]
    pain: [nci-pain-hp/control]
    route: [nci-pain-hp/route]
    choice: [nci-pain-hp/choice]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to consider switching opioids for cancer pain" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Cancer pain treated with an opioid"] --> symptoms["Review adverse effects<br/>and other possible causes"]
  symptoms --> toxicity{"Opioid neurotoxicity or<br/>unmanageable side effects?"}
  toxicity -->|yes| rotate["Consider switching opioids"]
  toxicity -->|no| pain{"Inadequate relief despite<br/>titration to tolerance?"}
  pain -->|yes| rotate
  pain -->|no| route{"Route change needed or new<br/>organ failure affecting safety?"}
  route -->|yes| rotate
  rotate --> choice["Choose with the patient<br/>Review prior exposure, route and cost"]
```

Point at a box to see its supporting recommendation.

This chart covers reasons to reconsider an opioid. It gives no conversion doses. For initial analgesia see [cancer pain](../cancer-pain/).
