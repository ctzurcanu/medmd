---
title: 'Chronic diarrhoea in adults: finding the cause'
license: cc-by-nc-4.0
diagram:
  summary: 'First tests, when to suspect cancer, and the order of specialist tests.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diarrhoea' }, { name: 'Irritable bowel syndrome' }]
  specialties: [Gastroenterology, General practice]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    first: [bsg-diarrhoea-2018/hist, bsg-diarrhoea-2018/blood]
    can: [bsg-diarrhoea-2018/cancer]
    scope: [bsg-diarrhoea-2018/cancer]
    norm: [bsg-diarrhoea-2018/calpro, bsg-diarrhoea-2018/ibs]
    ibs: [bsg-diarrhoea-2018/ibs]
    pers: [bsg-diarrhoea-2018/refer]
    bx: [bsg-diarrhoea-2018/colon]
    bile: [bsg-diarrhoea-2018/bile]
    sus: [bsg-diarrhoea-2018/small, bsg-diarrhoea-2018/panc, bsg-diarrhoea-2018/sibo]
    small: [bsg-diarrhoea-2018/small]
    panc: [bsg-diarrhoea-2018/panc]
    sibo: [bsg-diarrhoea-2018/sibo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic diarrhoea in adults: finding the cause' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:scope', to: large-intestine, type: shown-on-body }
  - { from: 'box:bx', to: large-intestine, type: shown-on-body }
  - { from: 'box:small', to: small-intestine, type: shown-on-body }
  - { from: 'box:panc', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with<br/>chronic diarrhoea"] --> first["History; blood count, ferritin,<br/>coeliac, thyroid, calprotectin"]
  first --> can{"Bleeding, or cancer<br/>suspected?"}
  can -->|yes| scope["Colonoscopy"]
  can -->|no| norm{"Tests normal, typical<br/>irritable bowel?"}
  norm -->|yes| ibs["Diagnose irritable bowel<br/>syndrome and treat"]
  ibs --> pers{"Symptoms<br/>persist?"}
  norm -->|no| bx["Refer: colonoscopy<br/>with biopsies"]
  pers -->|yes| bx
  bx --> bile["Test for bile acid<br/>diarrhoea"]
  bile --> sus{"What else is<br/>suspected?"}
  sus -->|small bowel| small["MR enterography or<br/>capsule endoscopy"]
  sus -->|fat malabsorption| panc["Faecal elastase"]
  sus -->|bacterial overgrowth| sibo["Trial of<br/>antibiotics"]
```

Point at a box to see the recommendation behind it.

The guideline prefers a positive test for bile acid diarrhoea to a trial of treatment without one.
