---
title: 'Choosing an anaemia test in pregnancy'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to test for anaemia if a full blood count is unavailable.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Anaemia' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Pregnant women]
  boxes:
    start: [who-maternal-2025/anaemia-test]
    cbc: [who-maternal-2025/anaemia-test]
    lab: [who-maternal-2025/anaemia-test]
    device: [who-maternal-2025/anaemia-test]
    test: [who-maternal-2025/anaemia-test]
    scale: [who-maternal-2025/anaemia-test-access]
    result: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Choosing an anaemia test in pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Assess anaemia in pregnancy"] --> cbc{"Full blood count<br/>available?"}
  cbc -->|yes| lab["Use the full blood count"]
  cbc -->|no| device{"On-site haemoglobinometer<br/>feasible?"}
  device -->|yes| test["Measure haemoglobin on site"]
  device -->|no| scale(["Consider the WHO<br/>haemoglobin colour scale"])
  lab --> result(["Interpret haemoglobin by trimester"])
  test --> result
  click result "/diagrams/anaemia-thresholds"
```

The colour scale is a fallback where cost prevents access to the preferred tests. A haemoglobin result identifies anaemia but does not by itself establish iron deficiency.
