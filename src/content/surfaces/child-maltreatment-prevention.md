---
title: 'Preventing child maltreatment in primary care'
license: uspstf
diagram:
  summary: 'Separate suspected abuse or neglect from preventive support for families without signs of maltreatment.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Child maltreatment' }, { name: 'Child neglect' }]
  specialties: [General practice, Paediatrics]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Infants, Children, Adolescents]
  boxes:
    start: [uspstf-child-maltreatment-2024/scope]
    signs: [uspstf-child-maltreatment-2024/scope]
    assess: [uspstf-child-maltreatment-2024/safety]
    report: [uspstf-child-maltreatment-2024/safety]
    evidence: [uspstf-child-maltreatment-2024/uncertain]
    need: [uspstf-child-maltreatment-2024/support]
    help: [uspstf-child-maltreatment-2024/support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing child maltreatment in primary care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child or adolescent under 18"] --> signs{"Signs, suspicion or known<br/>exposure to abuse or neglect?"}
  signs -->|Yes| assess["Assess the child and address safety"]
  assess --> report(["Follow applicable child protection<br/>reporting requirements"])
  signs -->|No| evidence["Benefit versus harm of preventive<br/>programmes remains uncertain"]
  evidence --> need["Discuss family needs and goals"]
  need --> help(["Consider parent education or<br/>community support as appropriate"])
```

This US statement does not assess every benefit of home visiting. Avoid biased assumptions about families when assessing risk. See [interviewing a child about suspected abuse](../child-abuse-interview/).
