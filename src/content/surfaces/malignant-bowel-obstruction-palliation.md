---
title: "Decompression for chronic malignant bowel obstruction"
license: nci-text
diagram:
  summary: "Compare stenting and venting options when surgery is unsuitable."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Malignant bowel obstruction" }]
  specialties: [Oncology, Surgery, Palliative care]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-gi-complications-hp/obstruction]
    image: [nci-gi-complications-hp/stent]
    suitable: [nci-gi-complications-hp/stent]
    stent: [nci-gi-complications-hp/stent]
    short: [nci-gi-complications-hp/venting]
    vent: [nci-gi-complications-hp/venting]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Decompression for chronic malignant bowel obstruction" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, select: ['ZA:Stomach'], view: front }
links:
  - { from: 'box:vent', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chronic malignant obstruction<br/>Surgery unsuitable"] --> image["Image the stricture and distal bowel<br/>Look for multiple obstructions"]
  image --> suitable{"Stenting feasible?"}
  suitable -->|yes| stent["Consider a palliative stent"]
  suitable -->|no| short["Nasogastric drainage can provide<br/>temporary decompression"]
  short -->|ongoing need| vent["Consider venting gastrostomy"]
```

Point at a box to see its supporting recommendation.

This applies to chronic obstruction in advanced cancer. See [acute small bowel obstruction](../small-bowel-obstruction/) for a different clinical setting.
