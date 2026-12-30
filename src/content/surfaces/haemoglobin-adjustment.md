---
title: "Adjusting haemoglobin before classifying anaemia"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How to account for elevation and smoking without correcting twice."
  topic: Blood
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Anaemia"}]
  specialties: [Haematology, General practice]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Children, Adolescents, Adults, Pregnant women]
  boxes:
    height: [who-haemoglobin-2024/2.a.1]
    high: [who-haemoglobin-2024/2.a.1]
    smoke: [who-haemoglobin-2024/2.a.2]
    amount: [who-haemoglobin-2024/2.a.2]
    method: [who-haemoglobin-2024/2.a.1, who-haemoglobin-2024/2.a.2]
    result: [who-haemoglobin-2024/2.a.1, who-haemoglobin-2024/2.a.2]
    threshold: [who-haemoglobin-2024/2.a.1, who-haemoglobin-2024/2.a.2]
    check: [who-haemoglobin-2024/2.b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adjusting haemoglobin before classifying anaemia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  height{"Home elevation at least 500 m<br/>above sea level?"}
  height -->|Yes| high["Find the elevation adjustment<br/>in WHO table 4"]
  height -->|No| smoke{"Does the person smoke?"}
  high --> smoke
  smoke -->|Yes| amount["Include the smoking adjustment<br/>from WHO table 5"]
  smoke -->|No| method{"Where will the total<br/>adjustment be applied?"}
  amount --> method
  method -->|Measured value| result["Subtract from haemoglobin<br/>and keep the usual cutoff"]
  method -->|Cutoff| threshold["Add to the cutoff<br/>and keep the measured result"]
  result --> check["Do not correct haemoglobin<br/>for inflammation or infection"]
  threshold --> check
```

Use one approach only. With no applicable adjustment, keep both values unchanged. At elevations above 2,500 m, check regional guidance. See [haemoglobin thresholds](../anaemia-thresholds/).
