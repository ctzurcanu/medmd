---
title: 'Losing weight without wanting to: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'From teeth and money to thyroid and cancer.'
  topic: Metabolism and weight
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Weight loss' }]
  specialties: [General practice, Internal medicine]
  systems: [Digestive system, Endocrine system]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: [smj-weight-2024/def, smj-weight-2024/cor]
    want: [smj-weight-2024/int]
    diet: [smj-weight-2024/int]
    eat: [smj-weight-2024/diet, smj-weight-2024/mow]
    mouth: [smj-weight-2024/mow]
    less: [smj-weight-2024/mow]
    mind: [smj-weight-2024/mow]
    glad: [smj-weight-2024/mow]
    all: [smj-weight-2024/diet, smj-weight-2024/scr]
    fu: [smj-weight-2024/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Losing weight without wanting to: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["How many kilos in how long?<br/>Old records, clothes, family"] --> want{"Wanted?"}
  want -->|yes| diet["Healthy diet, or an<br/>eating disorder?"]
  want -->|"no, over 5% in a year"| eat{"Eats as<br/>before?"}
  eat -->|yes| glad["Thyroid, diabetes, bowel<br/>disease, cancer"]
  eat -->|cannot| mouth["Teeth, mouth, swallowing, hands,<br/>help with meals"]
  eat -->|"no appetite, less food"| less["Medicines, alcohol, money, living alone,<br/>strict diets"]
  less --> mind["Sad, bereaved, forgetful,<br/>suspicious?"]
  glad --> all["Symptoms of all organs, family history,<br/>cancer screening for the age"]
  mouth --> all
  mind --> all
  all --> fu["No cause: see again<br/>every 1–4 months"]
```

Point at a box to see the recommendation behind it.

Sorting the causes by appetite, clothes as a sign and diabetes are general knowledge.
