---
title: "A positive infant HIV nucleic acid test"
license: us-government-work
diagram:
  summary: "Respond immediately to an unexpected positive result during testing for perinatal exposure."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Perinatal HIV exposure"}]
  specialties: ["Paediatrics", "Infectious diseases", "Neonatology"]
  systems: ["Immune system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Newborns", "Infants"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-infant-positive-test-1"]
    n1: ["nih-hiv-perinatal/hiv-infant-positive-test-2"]
    n2: ["nih-hiv-perinatal/hiv-infant-positive-test-3"]
    n3: ["nih-hiv-perinatal/hiv-infant-positive-test-4"]
    n4: ["nih-hiv-perinatal/hiv-infant-positive-test-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A positive infant HIV nucleic acid test" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["HIV nucleic acid test in an<br/>infant with perinatal exposure"]
    n1{"Is the result positive?"}
    n2["Obtain a new sample for repeat<br/>testing as soon as possible"]
    n3["Initiate antiretroviral<br/>treatment promptly with the<br/>paediatric HIV team while<br/>confirming the result"]
    n4["Continue age- and<br/>exposure-specific testing until<br/>HIV can be excluded"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
