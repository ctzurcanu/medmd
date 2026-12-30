---
title: 'Lipid screening in children and adolescents'
license: uspstf
diagram:
  summary: 'Identify when a lipid panel would be general screening and when testing addresses a family history or a secondary cause.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Familial hypercholesterolaemia' }, { name: 'Dyslipidaemia' }]
  specialties: [General practice, Paediatrics, Cardiology]
  systems: [Cardiovascular system]
  stages: [Screening]
  patients: [Children, Adolescents]
  boxes:
    start: [uspstf-paediatric-lipids-2023/scope]
    family: [uspstf-paediatric-lipids-2023/target]
    targeted: [uspstf-paediatric-lipids-2023/target]
    cause: [uspstf-paediatric-lipids-2023/target]
    assess: [uspstf-paediatric-lipids-2023/target]
    panel: [uspstf-paediatric-lipids-2023/panel]
    unsure: [uspstf-paediatric-lipids-2023/uncertain]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lipid screening in children and adolescents' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Age 20 or younger, no signs<br/>of a lipid disorder"] --> family{"Testing prompted by early<br/>cardiovascular disease in the family?"}
  family -->|Yes| targeted(["Targeted family assessment<br/>falls outside this review"])
  family -->|No| cause{"Suspected secondary cause<br/>or homozygous disease?"}
  cause -->|Yes| assess(["Investigate the suspected condition"])
  cause -->|No| panel["Considering a routine<br/>serum lipid panel"]
  panel --> unsure(["Evidence insufficient to advise<br/>for or against general screening"])
```

The review found no direct evidence that screening young people prevents later heart attacks or strokes. For an established lipid abnormality suggesting inherited disease, see [familial hypercholesterolaemia](../familial-hypercholesterolaemia/).
