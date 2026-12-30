---
title: "Abnormal blood counts and suspected leukaemia"
license: ogl-3.0
diagram:
  summary: "Distinguish a concerning blood film from isolated lymphocytosis in adults."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Leukaemia"}, {"name": "Lymphocytosis"}]
  specialties: ["General practice", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/blood-film-referral-1"]
    n1: ["scot-referral-2025/blood-film-referral-2"]
    n2: ["scot-referral-2025/blood-film-referral-3"]
    n3: ["scot-referral-2025/blood-film-referral-4"]
    n4: ["scot-referral-2025/blood-film-referral-5"]
    n5: ["scot-referral-2025/blood-film-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Abnormal blood counts and suspected leukaemia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Does the blood count or film<br/>suggest acute leukaemia or<br/>chronic myeloid leukaemia?"}
    n1["Refer as an emergency today"]
    n2["For lymphocytosis above 5 × 10⁹<br/>per litre, check for weight<br/>loss, fever, drenching sweats,<br/>enlarged nodes or spleen"]
    n3{"Any of these, haemoglobin below<br/>100 g/L, neutrophils below 1 ×<br/>10⁹/L or platelets below 100 ×<br/>10⁹/L?"}
    n4["Refer urgently to haematology<br/>for suspected malignancy"]
    n5["Use local guidance for isolated<br/>lymphocytosis"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
