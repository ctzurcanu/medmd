---
title: 'Preventing drug use in young people'
license: uspstf
diagram:
  summary: 'Distinguish primary prevention counselling through age 25 from screening or care for established drug use.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Illicit drug use' }, { name: 'Prescription drug misuse' }]
  specialties: [General practice, Paediatrics, Addiction medicine]
  systems: [Mental health]
  stages: [Prevention]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [uspstf-youth-drugs-2020/scope]
    prior: [uspstf-youth-drugs-2020/scope]
    assess: [uspstf-youth-drugs-2020/scope]
    purpose: [uspstf-youth-drugs-2020/drugs]
    screen: none
    scope: [uspstf-youth-drugs-2020/drugs]
    advice: [uspstf-youth-drugs-2020/uncertain]
    choice: [uspstf-youth-drugs-2020/methods]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing drug use in young people' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Young person through age 25"] --> prior{"Previous regular or harmful use<br/>or substance use disorder?"}
  prior -->|Yes| assess(["Assess use and treatment needs"])
  prior -->|No| purpose{"Purpose of the visit?"}
  purpose -->|Identify current drug use| screen(["Check screening guidance by age"])
  purpose -->|Prevent initiation| scope["Include misuse of medicines<br/>when discussing prevention"]
  scope --> advice["Net benefit of preventive<br/>counselling is uncertain"]
  advice --> choice(["No specific counselling programme<br/>has sufficient evidence"])
  click screen "/diagrams/drug-use-screening"
```

The prevention question includes medicines used for another purpose or by someone other than the intended patient. Alcohol and tobacco require separate decisions.
