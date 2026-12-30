---
title: "Haemoglobin thresholds for anaemia"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Choose the lower limit by age, sex or pregnancy trimester."
  topic: Blood
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Anaemia"}]
  specialties: [Haematology, General practice]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Children, Infants, Adolescents, Adults, Pregnant women]
  boxes:
    preg: [who-haemoglobin-2024/1.a-pregnancy]
    tri: [who-haemoglobin-2024/1.a-pregnancy]
    second: [who-haemoglobin-2024/1.a-pregnancy]
    other: [who-haemoglobin-2024/1.a-pregnancy]
    group: [who-haemoglobin-2024/1.a-children, who-haemoglobin-2024/1.a-adults]
    young: [who-haemoglobin-2024/1.a-children]
    older: [who-haemoglobin-2024/1.a-children]
    adult: [who-haemoglobin-2024/1.a-adults]
    below: [who-haemoglobin-2024/1.a-children, who-haemoglobin-2024/1.a-adults, who-haemoglobin-2024/1.a-pregnancy]
    normal: [who-haemoglobin-2024/1.a-children, who-haemoglobin-2024/1.a-adults, who-haemoglobin-2024/1.a-pregnancy]
    grade: [who-haemoglobin-2024/1.b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Haemoglobin thresholds for anaemia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  preg{"Pregnant?"}
  preg -->|Yes| tri{"Second trimester?"}
  tri -->|Yes| second["105 g/L"]
  tri -->|No| other["First or third trimester<br/>110 g/L"]
  preg -->|No| group{"Age?"}
  group -->|Under 5 years| young["6–23 months · 105 g/L<br/>24–59 months · 110 g/L"]
  group -->|5–14 years| older["5–11 years · 115 g/L<br/>12–14 years · 120 g/L"]
  group -->|15–65 years| adult["Women · 120 g/L<br/>Men · 130 g/L"]
  young --> below{"Adjusted haemoglobin<br/>below the limit?"}
  older --> below
  adult --> below
  second --> below
  other --> below
  below -->|Yes| grade["Anaemia<br/>Grade severity with WHO table 3"]
  below -->|No| normal["Outside the WHO definition<br/>of anaemia"]
```

Use only for ages 6 months to 65 years or pregnancy. Values are in **g/L**. Apply [elevation and smoking adjustments](../haemoglobin-adjustment/) to the measurement before following this chart. A low result alone does not identify its cause.
