---
title: 'Preventive iron after childbirth'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When local anaemia prevalence supports a postpartum prevention programme and how long to continue.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Anaemia' }, { name: 'Iron deficiency' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Blood]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [who-maternal-2025/iron-postpartum-check]
    anaemia: [who-maternal-2025/iron-postpartum-check]
    care: [who-maternal-2025/iron-postpartum-check]
    prevalent: [who-maternal-2025/iron-postpartum]
    offer: [who-maternal-2025/iron-postpartum]
    plan: [who-maternal-2025/iron-postpartum, who-maternal-2025/iron-postpartum-check]
    local: [who-maternal-2025/iron-postpartum]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventive iron after childbirth' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["After childbirth<br/>Whether breastfeeding or not"] --> anaemia{"Anaemia diagnosed?"}
  anaemia -->|yes| care(["Follow a treatment protocol<br/>for the cause of anaemia"])
  anaemia -->|no| prevalent{"Gestational anaemia<br/>a public health concern?"}
  prevalent -->|yes| offer["Consider oral iron with<br/>or without folic acid"]
  offer --> plan(["Start as early as possible<br/>Continue for 6–12 weeks"])
  prevalent -->|no| local(["Review individual needs<br/>and local policy"])
```

A prevalence of anaemia in pregnancy of 20% or more indicates at least a moderate population burden. Use a preventive regimen consistent with antenatal or nonpregnant adult guidance. Evaluate postpartum bleeding urgently.
