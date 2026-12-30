---
title: "Preparing a family for discharge after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Identify barriers to safe sleep, check that caregivers can manage care at home and arrange early review."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }]
  specialties: [Neonatology, Paediatrics]
  systems: [Whole body]
  stages: [Follow-up, Prevention]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r44]
    help: [ar-preterm-follow-up-2023/r44]
    team: [ar-preterm-follow-up-2023/r46]
    skills: [ar-preterm-follow-up-2023/r47]
    when: [ar-preterm-follow-up-2023/r48]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preparing a family for discharge after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Before discharge, can the family<br/>provide a safe place to sleep?"}
  start -->|no| help["Refer to social services<br/>for help with resources"]
  start -->|yes| skills["Verify safe care, medicines,<br/>supplements and prompt response<br/>to warning signs"]
  help --> skills
  skills --> team["Arrange the follow-up team<br/>and book appointments"]
  team --> when["Plan a first check within<br/>72 hours after discharge"]
```

Point at a box to see its supporting recommendation.

Argentina’s panel includes support for caregivers with disabilities. This chart covers home care and follow-up arrangements alongside medical readiness.
