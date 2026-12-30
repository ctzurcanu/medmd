---
title: "After a first episode of visceral leishmaniasis"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Assess secondary prophylaxis in immunocompromised patients after treatment in the Americas."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Visceral leishmaniasis"}, {"name": "HIV infection"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["paho-leishmaniasis-2022/hiv", "paho-leishmaniasis-2022/nonhiv"]
    n1: ["paho-leishmaniasis-2022/hiv"]
    n2: ["paho-leishmaniasis-2022/nonhiv"]
    n3: ["paho-leishmaniasis-2022/hiv"]
    n4: ["paho-leishmaniasis-2022/hiv"]
    n5: ["paho-leishmaniasis-2022/nonhiv"]
    n6: ["paho-leishmaniasis-2022/nonhiv"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "After a first episode of visceral leishmaniasis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Cause of immunosuppression?"}
    n1{"CD4 below 350 cells/mm³?"}
    n2{"Individual specialist<br/>assessment of immune<br/>suppression. Is prophylaxis<br/>indicated?"}
    n3["Offer liposomal amphotericin B<br/>prophylaxis"]
    n4["Outside the stated CD4<br/>criterion. Review individually"]
    n5["Arrange frequent clinical<br/>review"]
    n6["Plan specialist prophylaxis"]
    n0 -->|"HIV"| n1
    n0 -->|"Transplant or other cause"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No or unknown"| n4
    n2 -->|"No"| n5
    n2 -->|"Yes"| n6
```

Pan American Health Organization. [Guideline for the Treatment of Leishmaniasis in the Americas, second edition](https://doi.org/10.37774/9789275125038). Washington, DC, 2022.
