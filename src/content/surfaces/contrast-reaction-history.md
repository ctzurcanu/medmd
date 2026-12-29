---
title: 'Before a scan with contrast: earlier reactions'
license: cc-by-4.0
diagram:
  summary: 'When it came, what it looked like, which product.'
  topic: Skin and allergy
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Contrast media' }, { name: 'Drug hypersensitivity' }]
  specialties: [Allergology, Radiology]
  systems: [Immune system, Whole body]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    start: [tw-contrast-2022/risk]
    early_: [tw-contrast-2022/early]
    late_: [tw-contrast-2022/late]
    sev: [tw-contrast-2022/early]
    avoid_: [tw-contrast-2022/avoid]
    name_: [tw-contrast-2022/avoid]
    test_: [tw-contrast-2022/test]
    pre: [tw-contrast-2022/break]
    kid: none
    when: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before a scan with contrast: earlier reactions' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Ever a reaction to<br/>X-ray or CT contrast?"} -->|no| kid["Kidney disease, metformin,<br/>thyroid, pregnancy?"]
  start -->|yes| when{"How soon<br/>after it?"}
  when -->|within 1 hour| early_["Hives, swelling,<br/>vomiting, wheeze?"]
  when -->|"hours or days"| late_["Rash? Mostly gone<br/>within a week"]
  early_ --> sev{"Breathless, faint,<br/>needed adrenaline?"}
  late_ --> name_["Which product? Look in<br/>the old report"]
  sev -->|yes| avoid_["Never the same product;<br/>another scan, or allergy tests"]
  sev -->|no| name_
  name_ --> pre["Another product. Tablets before the<br/>scan do not protect fully"]
  avoid_ --> test_["Tests work best within<br/>6 months"]
  pre --> kid
  click kid "/diagrams/kidneys-and-contrast"
```

Point at a box to see the recommendation behind it.

The questions about kidneys, metformin, thyroid and pregnancy are general knowledge.
