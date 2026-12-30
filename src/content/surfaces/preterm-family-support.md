---
title: "Family care from the neonatal unit to home"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How bedside participation leads into discharge planning and additional home visits."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Low birth weight"}]
  specialties: [Neonatology, General practice]
  systems: [Whole body]
  stages: [Prevention, Follow-up]
  patients: [Newborns]
  boxes:
    bed: [who-preterm-2022/C.1]
    decide: [who-preterm-2022/C.1]
    help: [who-preterm-2022/C.2]
    support: [who-preterm-2022/C.2]
    prepare: [who-preterm-2022/C.2]
    home: [who-preterm-2022/C.3]
    plan: [who-preterm-2022/C.3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Family care from the neonatal unit to home" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  bed["Invite the family to share<br/>everyday bedside care from birth"]
  bed --> decide["Include the family in care decisions"]
  decide --> help{"Which extra support would help?"}
  help -->|Learning to provide care| support["Offer education, counselling<br/>or support from other parents"]
  help -->|Getting ready for home| prepare["Practise care and plan<br/>discharge together"]
  support --> home["After discharge, add home visits by trained<br/>health workers to routine postnatal contacts"]
  prepare --> home
  home --> plan["Tailor the content, frequency and length<br/>of visits to this family"]
```

This pathway covers babies born before 37 weeks or weighing less than 2.5 kg at birth. Families may want both forms of support. Review what they need during follow-up. See also [kangaroo care](../kangaroo-care/).
