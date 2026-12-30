---
title: 'Severe wasting or oedema at 6–59 months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which children need admission and who needs a closer assessment before outpatient care.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Emergency medicine, Nutrition]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B1, who-wasting-2023/B2a]
    danger: [who-wasting-2023/B1, who-wasting-2023/B2a, who-wasting-2023/B2-remarks]
    admit: [who-wasting-2023/B2a]
    test: [who-wasting-2023/B2a]
    risk: [who-wasting-2023/B2b]
    history: [who-wasting-2023/B2b]
    assess: [who-wasting-2023/B2b]
    decision: [who-wasting-2023/B2b, who-wasting-2023/B2c]
    clinic: [who-wasting-2023/B2c]
    transfer: none
    urgent: [who-wasting-2023/B1, who-wasting-2023/B2-remarks]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe wasting or oedema at 6–59 months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["At 6–59 months, severe wasting<br/>or nutritional oedema"] --> danger{"IMCI danger sign or<br/>acute complication?"}
  danger -->|yes| urgent["Treat emergencies<br/>immediately"]
  urgent --> admit(["Refer and admit"])
  danger -->|no| test{"Grade +++ oedema or<br/>failed appetite test?"}
  test -->|yes| admit
  test -->|no| risk{"Illness needing tests<br/>or longer-term care<br/>related to nutrition?"}
  risk -->|yes| assess["Assess in depth"]
  risk -->|no| history{"Poor outpatient progress<br/>or past severe wasting<br/>or nutritional oedema?"}
  history -->|yes| assess
  assess --> decision{"Admission needed?"}
  decision -->|yes| admit
  decision -->|no| clinic(["If appetite test passed,<br/>start outpatient care"])
  history -->|no| clinic
  admit --> transfer(["Later, assess readiness<br/>for outpatient care"])
  click transfer "/diagrams/severe-wasting-transfer"
```

IMCI means Integrated Management of Childhood Illness. Check for inability to drink or breastfeed, vomiting everything, current or recent convulsions, lethargy or unconsciousness. Acute complications include dehydration, shock and severe anaemia. Consult the full list in WHO’s remarks on B2 and B3. Do not delay urgent treatment for an appetite test.
