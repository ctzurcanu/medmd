---
title: "When to consider nutrition support during cancer treatment"
license: nci-text
diagram:
  summary: "Identify prolonged inadequate intake, malabsorption or obstruction before selecting a feeding route."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Malnutrition" }, { name: "Malabsorption" }]
  specialties: [Oncology, Nutrition]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-nutrition-hp/standard]
    routine: [nci-nutrition-hp/standard]
    considerneed: [nci-nutrition-hp/indications]
    support: [nci-nutrition-hp/indications]
    gut: [nci-nutrition-hp/route]
    tube: [nci-nutrition-hp/route]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to consider nutrition support during cancer treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult on active cancer treatment<br/>Oral nutrition inadequate"] --> considerneed{"Prolonged inadequate intake<br/>with malnutrition, or mechanical<br/>blockage before the small bowel?"}
  considerneed -->|yes| support["Assess for nutrition support"]
  considerneed -->|neither| routine["Avoid routine artificial feeding<br/>solely for cancer treatment"]
  support --> gut{"Gut usable safely?"}
  gut -->|yes| tube["Generally prefer enteral nutrition"]
```

Point at a box to see its supporting recommendation.

NCI describes prolonged inadequate intake or absorption as 7–14 days or longer in a malnourished patient. The team must review goals and prognosis separately in advanced disease.
