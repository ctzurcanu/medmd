---
title: "Leprosy treatment and reproductive care in Brazil"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Review treatment and reproductive plans before conception and after birth."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Leprosy"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Nervous system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Women", "Postpartum women"]
  boxes:
    n0: ["br-leprosy-2022/plan", "br-leprosy-2022/feeding", "br-leprosy-2022/postpartum"]
    n1: ["br-leprosy-2022/plan"]
    n2: ["br-leprosy-2022/feeding"]
    n3: ["br-leprosy-2022/postpartum"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Leprosy treatment and reproductive care in Brazil" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Which situation applies?"}
    n1["Review contraception,<br/>interactions and reactions.<br/>Prevent pregnancy with<br/>thalidomide use"]
    n2["Standard multidrug therapy<br/>alone is no reason to stop<br/>breastfeeding"]
    n3["Check for reactions and new<br/>nerve symptoms"]
    n0 -->|"Considering pregnancy"| n1
    n0 -->|"Breastfeeding"| n2
    n0 -->|"Early postpartum"| n3
```

Review every medication separately. The breastfeeding recommendation covers the standard regimen only.

Adapted in English from the Brazilian Ministry of Health’s 2022 leprosy protocol for care in Brazil.
