---
title: 'Strongyloides worm infection'
license: cdc-public-domain
diagram:
  summary: 'Look for it before steroids; treat, and check again.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Strongyloidiasis' }]
  specialties: [Infectious diseases, Internal medicine]
  systems: [Digestive system]
  stages: [Screening, Treatment]
  patients: [Adults]
  boxes:
    start: [cdc-strongy-2024/scr]
    pos: [cdc-strongy-2024/scr]
    no: [cdc-strongy-2024/scr]
    sev: [cdc-strongy-2024/hyp]
    hyp: [cdc-strongy-2024/hyp]
    loa: [cdc-strongy-2024/con]
    iv: [cdc-strongy-2024/iver]
    alb: [cdc-strongy-2024/alb]
    fu: [cdc-strongy-2024/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Strongyloides worm infection' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Affected area, and steroids planned<br/>or raised eosinophils"] --> pos{"Test positive?"}
  pos -->|no| no["Go on as planned"]
  pos -->|yes| sev{"Spread through<br/>the body?"}
  sev -->|yes| hyp["Less immunosuppression; ivermectin daily<br/>until clear for 2 weeks"]
  sev -->|no| loa{"Loa loa possible,<br/>or pregnant?"}
  loa -->|no| iv["Ivermectin<br/>for 1–2 days"]
  loa -->|yes| alb["Albendazole 7 days, not in<br/>first trimester; specialist"]
  iv --> fu["Stool test after<br/>2–4 weeks"]
  alb --> fu
```

Point at a box to see the recommendation behind it.

Steroids can turn a silent infection into a deadly one, so the test comes first.
