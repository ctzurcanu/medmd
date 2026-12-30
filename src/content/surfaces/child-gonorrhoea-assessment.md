---
title: "Gonorrhoea assessment in prepubertal children"
license: cdc-public-domain
diagram:
  summary: "Which tests can support diagnosis and what additional assessment is needed when infection is identified."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Gonorrhoea" }]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    start: [cdc-gonorrhea-children-2021/risk]
    sites: [cdc-gonorrhea-children-2021/risk]
    spread: [cdc-gonorrhea-children-2021/spread]
    extra: [cdc-gonorrhea-children-2021/spread]
    select: [cdc-gonorrhea-children-2021/diagnosis]
    avoid: [cdc-gonorrhea-children-2021/diagnosis]
    screen: [cdc-gonorrhea-children-2021/additional]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Gonorrhoea assessment in prepubertal children" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: throat, label: "Pharynx", select: ["LOCAL:male:pharynx"], view: front }
links:
  - { from: 'box:sites', to: throat, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with suspected gonorrhoea<br/>Address safeguarding"]
  sites["Include possible asymptomatic throat or rectal infection"]
  spread{"Signs of disseminated disease?"}
  extra["Request culture and susceptibility testing from relevant sites"]
  select["Consider culture or expert-guided validated molecular testing"]
  avoid["Do not rely on a Gram stain"]
  screen["With confirmed gonorrhoea, test for chlamydia, syphilis and HIV"]
  start --> sites
  sites --> spread
  spread -->|Yes| extra
  spread -->|No| select
  select --> avoid
  avoid --> screen
  extra --> screen
```

For children beyond the neonatal period. Involve an experienced safeguarding clinician and follow child protection procedures. A Gram stain cannot reliably establish or exclude gonorrhoea in prepubertal children. Follow the separate child STI assessment pathway for confirmation of positive results.
