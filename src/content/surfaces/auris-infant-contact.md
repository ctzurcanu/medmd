---
title: "Breastfeeding and skin-to-skin care with Candida auris"
license: cc-by-4.0
diagram:
  summary: "Identify active breast involvement and plan contact with families and the clinical team."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Candida auris colonisation"}, {"name": "Candida auris infection"}]
  specialties: ["Paediatrics", "Infection control"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Infants", "Newborns"]
  boxes:
    n0: ["shea-auris-2026/auris-infant-contact-1"]
    n1: ["shea-auris-2026/auris-infant-contact-2"]
    n2: ["shea-auris-2026/auris-infant-contact-3"]
    n3: ["shea-auris-2026/auris-infant-contact-4"]
    n4: ["shea-auris-2026/auris-infant-contact-5"]
    n5: ["shea-auris-2026/auris-infant-contact-6"]
    n6: ["shea-auris-2026/auris-infant-contact-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Breastfeeding and skin-to-skin care with Candida auris" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess the infant and caregiver<br/>before breastfeeding or<br/>skin-to-skin contact"]
    n1{"Active Candida auris lesion on<br/>the breast or infection of a<br/>milk duct?"}
    n2["Avoid direct breastfeeding and<br/>discard affected expressed<br/>milk. Plan safe feeding with<br/>the team"]
    n3["Keep the infant away from any<br/>actively infected skin"]
    n4{"Caregiver colonised, infected,<br/>medically vulnerable or<br/>frequently admitted to<br/>hospital?"}
    n5["Discuss risks, uncertainties<br/>and care preferences together.<br/>Agree individual precautions"]
    n6["Support breastfeeding and<br/>skin-to-skin care where<br/>appropriate"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Adapted as a clinical flowchart from Murray, Hakim, Ilboudo et al., Antimicrobial Stewardship & Healthcare Epidemiology (2026), [Infection prevention and control of Candida auris in pediatric settings](https://doi.org/10.1017/ash.2026.10419), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
