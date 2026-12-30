---
title: 'Antibiotics in outpatient care for wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When severe acute malnutrition warrants an oral antibiotic even without obvious infection at 6–59 months.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B2a, who-wasting-2023/B2c]
    stable: [who-wasting-2023/B2a, who-wasting-2023/B2b]
    assess: none
    severe: [who-wasting-2023/3.1, who-wasting-2023/3.2]
    oral: [who-wasting-2023/3.1]
    infection: [who-wasting-2023/3.2]
    specific: [who-wasting-2023/3.2]
    skip: [who-wasting-2023/3.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Antibiotics in outpatient care for wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child aged 6–59 months with<br/>wasting or nutritional oedema"] --> stable{"Uncomplicated and<br/>suitable for outpatient care?"}
  stable -->|no or uncertain| assess(["Assess for hospital care"])
  stable -->|yes| severe{"Severe wasting or<br/>nutritional oedema?"}
  severe -->|yes| oral(["Give a course of oral antibiotics<br/>such as amoxicillin"])
  severe -->|no| infection{"Clinical evidence<br/>of infection?"}
  infection -->|yes| specific(["Assess and treat the infection"])
  infection -->|no| skip(["No routine antibiotics"])
  click assess "/diagrams/severe-wasting-triage"
```

The linked admission criteria apply to severe wasting or nutritional oedema. Follow the local paediatric antibiotic protocol, including allergy and weight checks. This chart concerns the treatment phase only.
