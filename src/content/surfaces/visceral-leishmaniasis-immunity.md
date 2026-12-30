---
title: "Visceral leishmaniasis and immune status"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "In the Americas, review immune function before considering alternatives to liposomal amphotericin B."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Visceral leishmaniasis"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["paho-leishmaniasis-2022/monitor"]
    n1: ["paho-leishmaniasis-2022/first", "paho-leishmaniasis-2022/immune"]
    n2: ["paho-leishmaniasis-2022/immune"]
    n3: ["paho-leishmaniasis-2022/first"]
    n4: ["paho-leishmaniasis-2022/immune"]
    n5: ["paho-leishmaniasis-2022/alternatives"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Visceral leishmaniasis and immune status" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Arrange hospital care and<br/>toxicity monitoring"]
    n1{"Immunocompromised?"}
    n2["Use liposomal amphotericin B.<br/>Avoid pentavalent antimonials"]
    n3["Use liposomal amphotericin B<br/>and monitor renal function"]
    n4["Review lipid complex or<br/>deoxycholate formulations"]
    n5["Review patient-specific risks<br/>before choosing an alternative"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 -->|"If unavailable"| n4
    n3 -->|"If an alternative is needed"| n5
```

Use the full PAHO guidance for eligibility, drug selection and monitoring.

Pan American Health Organization. [Guideline for the Treatment of Leishmaniasis in the Americas, second edition](https://doi.org/10.37774/9789275125038). Washington, DC, 2022.
