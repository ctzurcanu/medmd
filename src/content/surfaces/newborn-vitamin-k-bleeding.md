---
title: "Bleeding in a newborn who may have missed vitamin K"
license: za-ndoh
diagram:
  summary: "Review prophylaxis, clotting results and alternative explanations while managing active bleeding."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Vitamin K deficiency bleeding"}]
  specialties: ["Neonatology", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-vitamin-k-bleeding-1"]
    n1: ["za-paediatric-2026/newborn-vitamin-k-bleeding-2"]
    n2: ["za-paediatric-2026/newborn-vitamin-k-bleeding-3"]
    n3: ["za-paediatric-2026/newborn-vitamin-k-bleeding-4"]
    n4: ["za-paediatric-2026/newborn-vitamin-k-bleeding-5"]
    n5: ["za-paediatric-2026/newborn-vitamin-k-bleeding-6"]
    n6: ["za-paediatric-2026/newborn-vitamin-k-bleeding-7"]
    n7: ["za-paediatric-2026/newborn-vitamin-k-bleeding-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bleeding in a newborn who may have missed vitamin K" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Urgently assess and support a<br/>bleeding newborn and check<br/>vitamin K at birth"]
    n1["Review prothrombin time, INR,<br/>platelet count and fibrinogen<br/>and exclude other causes"]
    n2{"Melaena present?"}
    n3["Consider swallowed maternal<br/>blood in the differential"]
    n4["Manage suspected vitamin K<br/>deficiency bleeding urgently<br/>under the neonatal protocol"]
    n5{"Possible intracranial bleeding<br/>or deterioration despite<br/>treatment?"}
    n6["Escalate for immediate<br/>specialist assessment"]
    n7["Continue close observation of<br/>circulation, oxygenation and<br/>haematocrit"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
