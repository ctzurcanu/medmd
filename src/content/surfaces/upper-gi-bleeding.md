---
title: 'Vomiting blood or black stools: the first day'
license: cc-by-nc-4.0
diagram:
  summary: 'The British care bundle for acute upper gastrointestinal bleeding.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gastrointestinal haemorrhage' }]
  specialties: [Gastroenterology, Emergency medicine, Internal medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-augib-2020/trigger]
    obs: [bsg-augib-2020/news, bsg-augib-2020/fluid, bsg-augib-2020/hb]
    score: [bsg-augib-2020/gbs, bsg-augib-2020/home]
    home: [bsg-augib-2020/home]
    cirr: [bsg-augib-2020/varic]
    terli: [bsg-augib-2020/varic]
    drugs: [bsg-augib-2020/asp, bsg-augib-2020/anti]
    uns: [bsg-augib-2020/icu, bsg-augib-2020/endo]
    soon: [bsg-augib-2020/icu, bsg-augib-2020/endo]
    day: [bsg-augib-2020/endo]
    after: [bsg-augib-2020/ppi, bsg-augib-2020/resume]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vomiting blood or black stools: the first day' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:day', to: stomach, type: shown-on-body }
  - { from: 'box:soon', to: stomach, type: shown-on-body }
  - { from: 'box:terli', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vomiting blood, coffee-ground<br/>vomit or black stools"] --> obs["Early warning score, fluids,<br/>transfuse below 70 g/l"]
  obs --> score{"Glasgow-Blatchford<br/>score"}
  score -->|0 or 1| home["Consider outpatient<br/>management"]
  score -->|2 or more| cirr{"Cirrhosis or varices<br/>suspected?"}
  cirr -->|yes| terli["Terlipressin<br/>and antibiotics"]
  cirr -->|no| drugs["Continue aspirin,<br/>interrupt anticoagulants"]
  terli --> drugs
  drugs --> uns{"Still<br/>unstable?"}
  uns -->|yes| soon["Critical care review,<br/>urgent endoscopy"]
  uns -->|no| day["Endoscopy<br/>within 24 hours"]
  soon --> after["High-risk ulcer: high-dose acid<br/>suppression; plan medicines"]
  day --> after
```

Point at a box to see the recommendation behind it.

Terlipressin needs caution with ischaemic heart disease or peripheral vascular disease. P2Y12 inhibitors in people with coronary stents are discussed with a cardiologist.
