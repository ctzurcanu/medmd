---
title: "A warm facial stain with rapid refill"
license: cc-by-4.0
diagram:
  summary: "Check whether a presumed port-wine stain suggests fast flow or an associated lymphatic anomaly."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Capillary malformation"}]
  specialties: ["Dermatology", "Paediatrics"]
  systems: ["Cardiovascular system", "Skin"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-capillary/warm-facial-birthmark-1"]
    n1: ["vascern-capillary/warm-facial-birthmark-2"]
    n2: ["vascern-capillary/warm-facial-birthmark-3"]
    n3: ["vascern-capillary/warm-facial-birthmark-4"]
    n4: ["vascern-capillary/warm-facial-birthmark-5"]
    n5: ["vascern-capillary/warm-facial-birthmark-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A warm facial stain with rapid refill" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess temperature, refill and<br/>distribution of the facial<br/>stain"]
    n1{"Warm lesion with rapid refill?"}
    n2["Consider an early arteriovenous<br/>malformation and use Doppler<br/>ultrasound when uncertain"]
    n3{"Symmetric sharply defined stain<br/>spanning the midline lower lip<br/>and adjacent mucosa?"}
    n4["Assess for CLAPO syndrome,<br/>facial or neck lymphatic<br/>malformation and overgrowth"]
    n5["Continue evaluation according<br/>to the distribution and<br/>associated findings"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent English flowchart adapted from the [working group article by Baselga et al.](https://doi.org/10.1097/jova.0000000000000102) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
