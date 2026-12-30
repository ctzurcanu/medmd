---
title: 'Severe wasting or nutritional oedema with HIV'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to coordinate nutrition, initial HIV treatment and investigation of persistent diarrhoea in children.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'HIV infection' }, { name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Infectious diseases, Paediatrics]
  systems: [Immune system]
  stages: [Treatment, Follow-up]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/7.1, who-wasting-2023/7.2]
    ready: [who-wasting-2023/7.1]
    stabilise: [who-wasting-2023/7.1]
    feeds: [who-wasting-2023/7.1]
    art: [who-wasting-2023/7.1]
    review: [who-wasting-2023/7.1]
    diarrhoea: [who-wasting-2023/7.4]
    tests: [who-wasting-2023/7.4]
    care: [who-wasting-2023/7.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe wasting or nutritional oedema with HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gut, label: Small intestine, select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:diarrhoea', to: gut, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with HIV and severe wasting<br/>or nutritional oedema<br/>Use standard therapeutic feeding"] --> ready{"Sepsis and metabolic<br/>complications stabilised?"}
  ready -->|no| stabilise["Continue stabilisation<br/>and reassess promptly"]
  ready -->|yes| feeds{"Appetite back and<br/>severe oedema resolved?"}
  feeds -->|no| stabilise
  feeds -->|yes| art["Start HIV treatment promptly<br/>Use the usual paediatric regimen"]
  art --> review["Monitor closely for 6–8 weeks<br/>in hospital and after transfer"]
  start --> diarrhoea{"Persistent diarrhoea<br/>despite usual care?"}
  diarrhoea -->|yes| tests(["Investigate infection and<br/>carbohydrate intolerance"])
  diarrhoea -->|no| care(["Continue therapeutic feeding"])
```

This chart addresses starting HIV treatment. It does not advise stopping established therapy. Check separately for other conditions that affect the timing of antiretrovirals. Investigate unresolved diarrhoea in parallel with nutritional care.
