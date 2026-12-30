---
title: "Follow-up of severe asymptomatic hypertension"
license: za-ndoh
diagram:
  summary: "Distinguish an asymptomatic reading from possible acute organ injury before considering outpatient care in South Africa."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Severe hypertension"}]
  specialties: ["General practice", "Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["za-phc-2026/asymptomatic-severe-bp-1"]
    n1: ["za-phc-2026/asymptomatic-severe-bp-2"]
    n2: ["za-phc-2026/asymptomatic-severe-bp-3"]
    n3: ["za-phc-2026/asymptomatic-severe-bp-4"]
    n4: ["za-phc-2026/asymptomatic-severe-bp-5"]
    n5: ["za-phc-2026/asymptomatic-severe-bp-6"]
    n6: ["za-phc-2026/asymptomatic-severe-bp-7"]
    n7: ["za-phc-2026/asymptomatic-severe-bp-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Follow-up of severe asymptomatic hypertension" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Nonpregnant adult with severe<br/>hypertension. Assess for<br/>symptoms and progressive target<br/>organ damage"]
    n1{"Any concerning symptoms or<br/>evidence of organ injury?"}
    n2["Assess immediately for<br/>hypertensive emergency or<br/>urgency and use the appropriate<br/>acute pathway"]
    n3["Observe in the clinic and<br/>repeat blood pressure after one<br/>hour of rest"]
    n4{"Still severely elevated at the<br/>same level?"}
    n5["Start the local two-drug oral<br/>treatment step with lifestyle<br/>measures and arrange review<br/>within one week"]
    n6["Refer for medical review if<br/>blood pressure remains above<br/>160/100 mmHg after four weeks"]
    n7["Reassess the repeated reading<br/>under the usual hypertension<br/>pathway"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n7
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
