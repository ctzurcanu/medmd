---
title: "Cutaneous leishmaniasis with additional treatment risks"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "PAHO recommendations for the Americas depend on coexisting disease and toxicity risk. Assess all applicable branches."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cutaneous leishmaniasis"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Older adults"]
  boxes:
    n0: ["paho-leishmaniasis-2022/ecg", "paho-leishmaniasis-2022/older", "paho-leishmaniasis-2022/immunity", "paho-leishmaniasis-2022/tb"]
    n1: ["paho-leishmaniasis-2022/ecg"]
    n2: ["paho-leishmaniasis-2022/older"]
    n3: ["paho-leishmaniasis-2022/immunity"]
    n4: ["paho-leishmaniasis-2022/tb"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cutaneous leishmaniasis with additional treatment risks" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Which risk is present?"}
    n1["Avoid systemic antimonials and<br/>pentamidine"]
    n2["Avoid pentavalent antimonials<br/>and review toxicity risk"]
    n3["Refer for specialist<br/>amphotericin treatment"]
    n4["Monitor adverse effects of<br/>combined therapy closely"]
    n0 -->|"Abnormal ECG"| n1
    n0 -->|"Over 50 years"| n2
    n0 -->|"Immunosuppression"| n3
    n0 -->|"Concurrent TB treatment"| n4
```

Pan American Health Organization. [Guideline for the Treatment of Leishmaniasis in the Americas, second edition](https://doi.org/10.37774/9789275125038). Washington, DC, 2022.
