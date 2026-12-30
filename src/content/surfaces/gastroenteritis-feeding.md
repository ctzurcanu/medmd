---
title: "Feeding during acute gastroenteritis under five"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Resume age-appropriate feeding early while treating dehydration."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Acute gastroenteritis"}]
  specialties: ["Paediatrics"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["ietsi-5768/gastroenteritis-feeding-1"]
    n1: ["ietsi-5768/gastroenteritis-feeding-2"]
    n2: ["ietsi-5768/gastroenteritis-feeding-3"]
    n3: ["ietsi-5768/gastroenteritis-feeding-4"]
    n4: ["ietsi-5768/gastroenteritis-feeding-5"]
    n5: ["ietsi-5768/gastroenteritis-feeding-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Feeding during acute gastroenteritis under five" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess hydration and replace<br/>losses promptly"]
    n1{"How old is the child?"}
    n2["Support exclusive breastfeeding<br/>in breastfed infants"]
    n3["Continue breastfeeding and<br/>offer age-appropriate<br/>complementary foods"]
    n4["Resume the usual diet early"]
    n5["Maintain rehydration and avoid<br/>antidiarrhoeal drugs such as<br/>loperamide"]
    n0 --> n1
    n1 -->|"Under 6 months"| n2
    n1 -->|"6 to 24 months"| n3
    n1 -->|"Over 2 years"| n4
    n2 --> n5
    n3 --> n5
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5768) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
