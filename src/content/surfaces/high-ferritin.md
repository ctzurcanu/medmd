---
title: "Raised ferritin and the risk of iron overload"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Identify a possible overload signal while investigating every raised result."
  topic: Blood
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Iron overload"}]
  specialties: [Haematology, General practice]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Adults, Older adults]
  boxes:
    start: [who-ferritin-2020/1.4]
    explore: [who-ferritin-2020/1.4]
    well: [who-ferritin-2020/1.3]
    status: [who-ferritin-2020/1.3]
    m: [who-ferritin-2020/1.3]
    n: [who-ferritin-2020/1.3]
    illness: [who-ferritin-2020/1.3]
    risk: [who-ferritin-2020/1.3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Raised ferritin and the risk of iron overload" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Raised ferritin in a nonpregnant adult"]
  start --> well{"Otherwise healthy?"}
  well -->|Yes| status{"Which group?"}
  status -->|Menstruating women| m["Above 150 µg/L"]
  status -->|Men or non-menstruating women| n["Above 200 µg/L"]
  well -->|No| illness["Above 500 µg/L"]
  m --> risk["These levels may signal<br/>iron overload risk"]
  n --> risk
  illness --> risk
  start --> explore["For every raised value, assess the person<br/>and investigate the cause with further tests"]
```

The thresholds flag possible risk. They cannot confirm or exclude iron overload. Clinical assessment applies even when a raised result is below the listed risk threshold.
