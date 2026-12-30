---
title: "Supporting a person who cares for someone with dementia"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Counselling, practical relief and care for a carer’s own depression or anxiety."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Dementia" }, { name: "Caregiver burden" }]
  specialties: [General practice, Geriatrics, Psychiatry]
  systems: [Mental health]
  stages: [Treatment, Follow-up]
  patients: [Carers]
  boxes:
    start: [who-mhgap-2023/DEM1.1]
    offer: [who-mhgap-2023/DEM1.1]
    access: [who-mhgap-2023/DEM1.1-access]
    remote: [who-mhgap-2023/DEM1.1-access]
    respite: [who-mhgap-2023/DEM1.2]
    check_: [who-mhgap-2023/DEM1.3]
    care: [who-mhgap-2023/DEM1.3]
    support: [who-mhgap-2023/DEM1.1, who-mhgap-2023/DEM1.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Supporting a person who cares for someone with dementia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Family member, friend or other<br/>informal carer of a person with dementia"]
  start --> offer["Offer counselling, coping skills,<br/>mindfulness or combined support"]
  offer --> access{"Do time, cost or travel<br/>make attendance difficult?"}
  access -->|yes| remote["Explore telephone or online support"]
  access -->|no| respite["Consider respite at home,<br/>day care or a short stay"]
  remote --> respite
  start --> check_{"Assess the carer for<br/>depression and anxiety.<br/>Is either present?"}
  check_ -->|yes| care["Provide care for that condition<br/>alongside carer support"]
  check_ -->|no| support["Continue to offer support<br/>based on the carer’s needs"]
```

Point at a box to see its supporting recommendation.

The carer may live elsewhere. For the person receiving care, see [activity and mood in dementia](../dementia-activity-mood/).
