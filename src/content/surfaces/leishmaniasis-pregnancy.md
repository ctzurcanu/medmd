---
title: "Leishmaniasis in pregnancy in the Americas"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Specialist care is needed for treatment selection in pregnancy. This pathway covers skin and mucosal disease."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cutaneous leishmaniasis"}, {"name": "Mucosal leishmaniasis"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["paho-leishmaniasis-2022/preg-avoid"]
    n1: ["paho-leishmaniasis-2022/preg-skin", "paho-leishmaniasis-2022/preg-mucosa"]
    n2: ["paho-leishmaniasis-2022/preg-skin"]
    n3: ["paho-leishmaniasis-2022/preg-skin", "paho-leishmaniasis-2022/preg-mucosa"]
    n4: ["paho-leishmaniasis-2022/preg-skin"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Leishmaniasis in pregnancy in the Americas" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Exclude antimonials,<br/>miltefosine and pentamidine"]
    n1{"Which form is present?"}
    n2{"Assess suitability for<br/>thermotherapy. Is systemic care<br/>needed?"}
    n3["Refer for specialist review of<br/>amphotericin treatment"]
    n4["Discuss thermotherapy with the<br/>treatment team"]
    n0 --> n1
    n1 -->|"Cutaneous"| n2
    n1 -->|"Mucosal or combined"| n3
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Pan American Health Organization. [Guideline for the Treatment of Leishmaniasis in the Americas, second edition](https://doi.org/10.37774/9789275125038). Washington, DC, 2022.
