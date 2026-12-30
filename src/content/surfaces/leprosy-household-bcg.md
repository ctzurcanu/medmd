---
title: "BCG review for household contacts of leprosy in Brazil"
license: cc-by-nc-sa-4.0
diagram:
  summary: "For contacts older than one year, assess possible disease before checking eligibility for BCG."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Leprosy"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Nervous system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["br-leprosy-2022/household"]
    n1: ["br-leprosy-2022/household"]
    n2: ["br-leprosy-2022/bcg"]
    n3: ["br-leprosy-2022/bcg", "br-leprosy-2022/contra"]
    n4: ["br-leprosy-2022/bcg"]
    n5: ["br-leprosy-2022/positive"]
    n6: ["br-leprosy-2022/positive"]
    n7: ["br-leprosy-2022/positive"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "BCG review for household contacts of leprosy in Brazil" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Clinical assessment identifies<br/>disease?"}
    n1["Arrange leprosy care"]
    n2{"Previous BCG doses by record or<br/>scar?"}
    n3{"Eligible after national vaccine<br/>safety checks?"}
    n4["Offer BCG according to the<br/>Brazilian protocol"]
    n5{"Teach symptom reporting. Is<br/>anti-PGL-1 serology positive<br/>without disease?"}
    n6["Plan annual review for five<br/>years"]
    n7["Return promptly for symptoms"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Zero or one"| n3
    n2 -->|"Two or more"| n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"Other"| n7
```

Check revaccination exclusions including pregnancy, immune deficiency, malignancy and high-dose corticosteroids. This chart concerns Brazilian BCG policy.

Adapted in English from the Brazilian Ministry of Health’s 2022 leprosy protocol for care in Brazil.
