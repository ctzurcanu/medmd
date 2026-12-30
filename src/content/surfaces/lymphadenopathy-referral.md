---
title: "Generalised or isolated lymph node enlargement"
license: ogl-3.0
diagram:
  summary: "Choose a referral route for unexplained enlarged lymph nodes in adults."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Lymphoma"}]
  specialties: ["General practice", "Haematology"]
  systems: ["Lymphatic system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/lymphadenopathy-referral-1"]
    n1: ["scot-referral-2025/lymphadenopathy-referral-2"]
    n2: ["scot-referral-2025/lymphadenopathy-referral-3"]
    n3: ["scot-referral-2025/lymphadenopathy-referral-4"]
    n4: ["scot-referral-2025/lymphadenopathy-referral-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Generalised or isolated lymph node enlargement" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Is lymphadenopathy generalised?"}
    n1["Refer urgently to haematology,<br/>particularly with systemic<br/>symptoms or an enlarged liver<br/>or spleen"]
    n2{"Unexplained isolated node at<br/>least 2 cm, growing or present<br/>for at least six weeks?"}
    n3["Use the local urgent cancer<br/>route for assessment and<br/>possible biopsy"]
    n4["Review the site, associated<br/>symptoms and clinical course"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
