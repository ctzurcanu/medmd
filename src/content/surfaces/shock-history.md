---
title: 'Collapse with low blood pressure: what to ask'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Where did the fluid or the blood go?'
  topic: Emergencies and surgery
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Shock' }]
  specialties: [Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    q: none
    f: [who-bec-2018/vom, who-bec-2018/burn]
    b: [who-bec-2018/gib, who-bec-2018/preg]
    i: [who-bec-2018/inf]
    h: [who-bec-2018/mi]
    s: [who-bec-2018/spin]
    k: [who-bec-2018/allg]
    d: [who-bec-2018/dka]
    an: [who-bec-2018/ane]
    go: none
    care: [who-bec-2018/ane]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Collapse with low blood pressure: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Weak, cold, fast pulse,<br/>low pressure"] --> go["Oxygen, a drip and warmth;<br/>ask at the same time"]
  go --> q{"What happened?"}
  q -->|"vomiting, diarrhoea, burns"| f["Loss of fluid"]
  q -->|"black or bloody stool, pregnancy, vaginal bleeding"| b["Bleeding, also<br/>inside the belly"]
  q -->|"fever, HIV"| i["Severe infection"]
  q -->|chest pain| h["Heart attack"]
  q -->|"injury, numb or weak"| s["Bleeding, or shock from<br/>the spinal cord"]
  q -->|"sting, food, new medicine"| k["Severe allergy: adrenaline"]
  q -->|"diabetes, deep breathing"| d["Ketoacidosis"]
  f --> an{"Pale or<br/>malnourished?"}
  an -->|yes| care["Give fluids with<br/>special care"]
```

Point at a box to see the recommendation behind it.

Signs of shock, oxygen and adrenaline are general knowledge.
