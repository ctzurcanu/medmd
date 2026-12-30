---
title: "Pain relief during labour and episiotomy"
license: za-ndoh
diagram:
  summary: "Match analgesia options to the stage of labour in a staffed maternity unit."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Labour pain"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/labour-analgesia-stages-1"]
    n1: ["za-phc-2026/labour-analgesia-stages-2"]
    n2: ["za-phc-2026/labour-analgesia-stages-3"]
    n3: ["za-phc-2026/labour-analgesia-stages-4"]
    n4: ["za-phc-2026/labour-analgesia-stages-5"]
    n5: ["za-phc-2026/labour-analgesia-stages-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pain relief during labour and episiotomy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Offer companion support and<br/>hydration and follow progress<br/>on the partogram"]
    n1{"Still in the first stage before<br/>full dilatation?"}
    n2["Discuss appropriate pain<br/>relief, including inhaled<br/>nitrous oxide with oxygen<br/>particularly in advanced first<br/>stage"]
    n3{"During the second stage, is<br/>episiotomy clinically needed?"}
    n4["Provide appropriate local<br/>anaesthesia before episiotomy"]
    n5["Continue supportive intrapartum<br/>care"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
