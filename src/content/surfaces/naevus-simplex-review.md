---
title: "A midline facial stain with or without macrocephaly"
license: cc-by-4.0
diagram:
  summary: "Distinguish a typical fading naevus simplex from a pattern that warrants neurological evaluation."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Capillary malformation"}]
  specialties: ["Dermatology", "Paediatrics"]
  systems: ["Cardiovascular system", "Skin"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-capillary/naevus-simplex-review-1"]
    n1: ["vascern-capillary/naevus-simplex-review-2"]
    n2: ["vascern-capillary/naevus-simplex-review-3"]
    n3: ["vascern-capillary/naevus-simplex-review-4"]
    n4: ["vascern-capillary/naevus-simplex-review-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A midline facial stain with or without macrocephaly" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Infant with a clinically<br/>typical naevus simplex on the<br/>forehead or philtrum"]
    n1{"Is the head circumference<br/>abnormally large?"}
    n2["Consider a capillary<br/>malformation with brain<br/>overgrowth, especially with a<br/>darker stain"]
    n3["Refer to neurology for cranial<br/>MRI and discuss genetic<br/>assessment"]
    n4["Typical lesions usually fade<br/>during the first two years and<br/>need no additional work-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Independent English flowchart adapted from the [working group article by Baselga et al.](https://doi.org/10.1097/jova.0000000000000102) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
