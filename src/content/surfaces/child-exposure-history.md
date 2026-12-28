---
title: 'What is around the child?'
license: cdc-public-domain
diagram:
  summary: 'Lead, smoke, pesticides, water: by age.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Environmental exposure' }, { name: 'Lead poisoning' }]
  specialties: [Paediatrics, Occupational medicine]
  systems: [Whole body]
  stages: [Prevention, Screening]
  patients: [Children, Pregnant women]
  boxes:
    start: none
    preg: [atsdr-ped-2023/pre]
    baby: [atsdr-ped-2023/well, atsdr-ped-2023/sub]
    tod: [atsdr-ped-2023/well, atsdr-ped-2023/sub]
    teen: [atsdr-ped-2023/teen]
    par: [atsdr-ped-2023/par]
    sus: [atsdr-ped-2023/sick]
    co: [atsdr-ped-2023/sub]
    full: [atsdr-ped-2023/full]
    adv: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'What is around the child?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Age?"} -->|before birth| preg["Smoking, fish with mercury, renovation,<br/>work of both parents"]
  start -->|baby| baby["Water for the bottle, smoke at home,<br/>heating with gas or wood"]
  start -->|"1–6 years"| tod["Old paint, dust, eats earth or paint,<br/>pesticides, medicines in reach"]
  start -->|teenager| teen["Job, hobbies, vaping,<br/>sniffing"]
  preg --> par["Do parents bring dust home on<br/>work clothes or shoes?"]
  baby --> par
  tod --> par
  teen --> par
  par --> sus{"Unusual illness, or<br/>others ill too?"}
  sus -->|whole house has headache| co["Carbon monoxide:<br/>out, fire brigade"]
  sus -->|yes| full["Full exposure history;<br/>expert, then tests"]
  sus -->|no| adv["Advice for<br/>this age"]
```

Point at a box to see the recommendation behind it.

Old paint by age, vaping, sniffing and what to do with carbon monoxide are general knowledge.
