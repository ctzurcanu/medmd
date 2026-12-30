---
title: "Staying overnight with a hospitalised child"
license: cc-by-4.0
diagram:
  summary: "Plan rooming-in when the child or caregiver has Candida auris."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Candida auris colonisation"}, {"name": "Candida auris infection"}]
  specialties: ["Paediatrics", "Infection control"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Children"]
  boxes:
    n0: ["shea-auris-2026/auris-family-stays-1"]
    n1: ["shea-auris-2026/auris-family-stays-2"]
    n2: ["shea-auris-2026/auris-family-stays-3"]
    n3: ["shea-auris-2026/auris-family-stays-4"]
    n4: ["shea-auris-2026/auris-family-stays-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Staying overnight with a hospitalised child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child or caregiver with Candida<br/>auris is planning a hospital<br/>stay"]
    n1{"Does the caregiver have an<br/>active infection?"}
    n2{"Has the caregiver received<br/>appropriate antifungal<br/>treatment and shown<br/>improvement?"}
    n3["Defer rooming-in pending<br/>clinical and local infection<br/>prevention review"]
    n4["Support staying together under<br/>local guidance. Colonisation<br/>alone does not preclude<br/>rooming-in"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"Colonised or unaffected"| n4
    n2 -->|"Yes"| n4
    n2 -->|"No or uncertain"| n3
```

Adapted as a clinical flowchart from Murray, Hakim, Ilboudo et al., Antimicrobial Stewardship & Healthcare Epidemiology (2026), [Infection prevention and control of Candida auris in pediatric settings](https://doi.org/10.1017/ash.2026.10419), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
