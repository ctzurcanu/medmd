---
title: "HIV treatment during drug-susceptible TB care (WHO)"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When to begin antiretroviral therapy after starting treatment for drug-susceptible tuberculosis, including the meningitis exception."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tuberculosis"}, {"name": "HIV infection"}, {"name": "Tuberculous meningitis"}]
  specialties: ["Infectious diseases", "Paediatrics"]
  systems: ["Immune system", "Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents", "Children", "Infants"]
  boxes:
    n0: ["who-tb-treatment-2026/art-timing", "who-tb-treatment-2026/art-meningitis"]
    n1: ["who-tb-treatment-2026/art-timing"]
    n2: ["who-tb-treatment-2026/art-meningitis"]
    n3: ["who-tb-treatment-2026/art-meningitis"]
    n4: ["who-tb-treatment-2026/art-meningitis"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV treatment during drug-susceptible TB care (WHO)" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Starting TB treatment in a<br/>person with HIV. Signs or<br/>symptoms of meningitis?"}
    n1["Start antiretrovirals promptly<br/>within 2 weeks regardless of<br/>CD4 count"]
    n2{"Urgently assess the cause. Is<br/>this TB meningitis?"}
    n3["Consider starting<br/>antiretrovirals 4–8 weeks after<br/>starting TB therapy"]
    n4["Seek specialist guidance on<br/>timing for this cause"]
    n0 -->|"No"| n1
    n0 -->|"Yes"| n2
    n2 -->|"Yes"| n3
    n2 -->|"Other or uncertain"| n4
```

Adapted from WHO, [consolidated guidelines on tuberculosis, module 4](https://www.ncbi.nlm.nih.gov/sites/books/NBK625325/), section A3.2. The [South African adult hospital pathway](../hiv-starting-treatment/) uses a different timing rule. Apply the guidance for the relevant setting.
