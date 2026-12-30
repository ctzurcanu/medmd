---
title: "Who needs home glucose checks in type 2 diabetes?"
license: cc-by-4.0
diagram:
  summary: "Distinguish routine finger-stick testing with insulin from targeted tests for other medicines and special circumstances."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Diabetes mellitus, type 2" }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [ar-type-2-diabetes-2019/p58insulin, ar-type-2-diabetes-2019/p58secretagogue, ar-type-2-diabetes-2019/p58low]
    insulin: [ar-type-2-diabetes-2019/p58insulin]
    secretagogue: [ar-type-2-diabetes-2019/p58secretagogue]
    trigger: [ar-type-2-diabetes-2019/p58secretagogue]
    monitor: [ar-type-2-diabetes-2019/p58secretagogue]
    low: [ar-type-2-diabetes-2019/p58low]
    situations: [ar-type-2-diabetes-2019/p59exception]
    extra: [ar-type-2-diabetes-2019/p59exception]
    skills: [ar-type-2-diabetes-2019/p59skills]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Who needs home glucose checks in type 2 diabetes?" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Adult with type 2 diabetes<br/>Current treatment?"}
  start -->|includes insulin| insulin["Individualise monitoring frequency<br/>to regimen, goals and risk"]
  start -->|sulfonylurea or meglitinide without insulin| secretagogue["Check for symptoms of low glucose,<br/>hazardous tasks or dose changes"]
  secretagogue -->|any present| trigger["Use targeted glucose checks"]
  trigger -->|symptomatic low confirmed| monitor["Monitor temporarily while<br/>treatment is adjusted"]
  start -->|only low-risk medicines| low["Routine testing generally unnecessary"]
  start --> situations{"Acute illness, systemic steroid<br/>start or dose change,<br/>or unreliable HbA1c?"}
  situations -->|yes| extra["Consider additional glucose checks"]
  extra --> skills["Review testing skills, use of results<br/>and burden whenever testing is used"]
  monitor --> skills
  insulin --> skills
```

Point at a box to see its supporting recommendation.

This is Argentina’s framework for capillary self-monitoring. Special circumstances can apply with any medicine. Continuous glucose monitoring is outside this chart.
