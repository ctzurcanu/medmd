---
title: "Local treatment eligibility for cutaneous leishmaniasis"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "For adults in the Americas, assess lesion burden, site, immune status and capacity for follow-up."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cutaneous leishmaniasis"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Immune system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["paho-leishmaniasis-2022/local"]
    n1: ["paho-leishmaniasis-2022/local"]
    n2: ["paho-leishmaniasis-2022/local"]
    n3: ["paho-leishmaniasis-2022/local", "paho-leishmaniasis-2022/shared"]
    n4: ["paho-leishmaniasis-2022/local", "paho-leishmaniasis-2022/shared"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Local treatment eligibility for cutaneous leishmaniasis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"One to three lesions, each at<br/>most 900 mm² and 3 cm across?"}
    n1{"Any lesion on the head or near<br/>a joint?"}
    n2{"No immunosuppression and<br/>follow-up possible?"}
    n3["Discuss suitable local options<br/>and arrange follow-up"]
    n4["Outside local criteria. Review<br/>systemic options with a<br/>specialist"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n4
    n1 -->|"Yes"| n4
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Pan American Health Organization. [Guideline for the Treatment of Leishmaniasis in the Americas, second edition](https://doi.org/10.37774/9789275125038). Washington, DC, 2022.
