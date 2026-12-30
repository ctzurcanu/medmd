---
title: "Complicated diarrhoea during cancer treatment"
license: nci-text
diagram:
  summary: "Identify lower-grade diarrhoea that warrants thorough evaluation because of accompanying symptoms or risks."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Diarrhoea" }]
  specialties: [Oncology, Gastroenterology, Palliative care]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [nci-gi-complications-hp/diarrhoea-review]
    grade: [nci-gi-complications-hp/diarrhoea-grade]
    assess: [nci-gi-complications-hp/diarrhoea-grade]
    symptom: [nci-gi-complications-hp/diarrhoea-warning]
    risk: [nci-gi-complications-hp/diarrhoea-risk]
    simple: [nci-gi-complications-hp/diarrhoea-simple]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Complicated diarrhoea during cancer treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: colon, label: Large intestine, select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: colon, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cancer treatment with diarrhoea<br/>Assess severity and hydration promptly"] --> grade{"Grade 3 or 4?"}
  grade -->|yes| assess["Complicated diarrhoea<br/>Evaluate thoroughly and monitor closely"]
  grade -->|grade 1 or 2| symptom{"Fever, sepsis, neutropenia,<br/>bleeding or dehydration?"}
  symptom -->|yes| assess
  symptom -->|no| risk{"Significant cramps, grade 2 or<br/>higher nausea or vomiting,<br/>or functional decline?"}
  risk -->|yes| assess
  risk -->|no other signs or symptoms| simple["Conservative care may suffice"]
```

Point at a box to see its supporting recommendation.

The clinical team assigns the grade. Moderate or severe cramping counts as a warning sign. Treatment depends on the cause and the anticancer regimen.
