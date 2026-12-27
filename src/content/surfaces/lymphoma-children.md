---
title: 'Non-Hodgkin lymphoma in children'
license: nci-text
diagram:
  summary: 'Breathing first, then the kind of lymphoma.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Non-Hodgkin lymphoma' }]
  specialties: [Oncology, Paediatrics]
  systems: [Blood, Lymphatic system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [nci-child-nhl/a]
    air: [nci-child-nhl/a]
    now: none
    kind: none
    bcell: [nci-child-nhl/b]
    med: [nci-child-nhl/c]
    lb: [nci-child-nhl/d]
    alcl: [nci-child-nhl/e]
    rel: [nci-child-nhl/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Non-Hodgkin lymphoma in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Painless nodes, swollen belly,<br/>fever or night sweats"] --> air{"Trouble breathing or<br/>swollen face and neck?"}
  air -->|yes| now["Emergency: do not lay flat or<br/>sedate; expert team at once"]
  air -->|no| kind{"Biopsy:<br/>which kind?"}
  now --> kind
  kind -->|Burkitt, large B-cell| bcell["Chemotherapy with or<br/>without rituximab"]
  kind -->|in the chest| med["Chemotherapy, prednisone,<br/>rituximab"]
  kind -->|lymphoblastic| lb["Chemotherapy and protection<br/>of the brain"]
  kind -->|anaplastic| alcl["Chemotherapy; later brentuximab<br/>vedotin or crizotinib"]
  bcell -->|it returns| rel["Transplant or<br/>CAR T cells"]
  lb -->|it returns| rel
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The advice in the emergency box is general knowledge.
