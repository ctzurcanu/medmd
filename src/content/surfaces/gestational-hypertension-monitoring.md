---
title: "Monitoring gestational hypertension outside hospital"
license: za-ndoh
diagram:
  summary: "Identify escalation triggers during follow-up of hypertension beginning from 20 weeks."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Gestational hypertension"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Cardiovascular system"]
  stages: ["Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/gestational-hypertension-monitoring-1"]
    n1: ["za-phc-2026/gestational-hypertension-monitoring-2"]
    n2: ["za-phc-2026/gestational-hypertension-monitoring-3"]
    n3: ["za-phc-2026/gestational-hypertension-monitoring-4"]
    n4: ["za-phc-2026/gestational-hypertension-monitoring-5"]
    n5: ["za-phc-2026/gestational-hypertension-monitoring-6"]
    n6: ["za-phc-2026/gestational-hypertension-monitoring-7"]
    n7: ["za-phc-2026/gestational-hypertension-monitoring-8"]
    n8: ["za-phc-2026/gestational-hypertension-monitoring-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Monitoring gestational hypertension outside hospital" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check blood pressure, symptoms,<br/>urine protein and signs of<br/>organ dysfunction"]
    n1{"Severe features such as visual<br/>disturbance, pulmonary oedema<br/>or severe persistent epigastric<br/>pain?"}
    n2["Arrange urgent high-risk<br/>obstetric assessment"]
    n3{"Pre-eclampsia or poorly<br/>controlled blood pressure?"}
    n4["Refer to obstetric care"]
    n5{"At 38 weeks or later?"}
    n6["Refer for delivery under this<br/>protocol"]
    n7["If stable without proteinuria,<br/>review weekly including blood<br/>pressure, urine and fetal<br/>wellbeing. Measure fundal<br/>height fortnightly"]
    n8["Explain urgent warning signs<br/>including headache, visual<br/>symptoms, abdominal pain and<br/>bleeding"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
    n7 --> n8
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
