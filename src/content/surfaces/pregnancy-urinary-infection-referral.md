---
title: "Lower urinary infection or pyelonephritis in pregnancy"
license: za-ndoh
diagram:
  summary: "Recognise upper tract infection and review the response to initial treatment."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Urinary tract infection in pregnancy"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Urinary system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/pregnancy-urinary-infection-referral-1"]
    n1: ["za-phc-2026/pregnancy-urinary-infection-referral-2"]
    n2: ["za-phc-2026/pregnancy-urinary-infection-referral-3"]
    n3: ["za-phc-2026/pregnancy-urinary-infection-referral-4"]
    n4: ["za-phc-2026/pregnancy-urinary-infection-referral-5"]
    n5: ["za-phc-2026/pregnancy-urinary-infection-referral-6"]
    n6: ["za-phc-2026/pregnancy-urinary-infection-referral-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Lower urinary infection or pyelonephritis in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Pregnant patient with urinary<br/>symptoms. Assess for systemic<br/>illness and obtain midstream<br/>urine for culture"]
    n1{"Fever, flank tenderness,<br/>vomiting or other signs<br/>suggesting pyelonephritis or<br/>sepsis?"}
    n2["Refer urgently and start<br/>appropriate hospital transfer<br/>care including empiric<br/>antibiotics and hydration"]
    n3["For lower infection, begin<br/>empiric therapy while awaiting<br/>culture"]
    n4{"Resistant organism or failure<br/>to respond?"}
    n5["Refer for further assessment"]
    n6["Review susceptibility results<br/>and monitor recovery"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
