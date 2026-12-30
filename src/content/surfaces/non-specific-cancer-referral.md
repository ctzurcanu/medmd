---
title: "Cancer concern without a clear primary site"
license: ogl-3.0
diagram:
  summary: "Choose a site-specific or rapid diagnostic pathway for unexplained systemic symptoms."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected cancer"}]
  specialties: ["General practice", "Oncology"]
  systems: ["Whole body"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/non-specific-cancer-referral-1"]
    n1: ["scot-referral-2025/non-specific-cancer-referral-2"]
    n2: ["scot-referral-2025/non-specific-cancer-referral-3"]
    n3: ["scot-referral-2025/non-specific-cancer-referral-4"]
    n4: ["scot-referral-2025/non-specific-cancer-referral-5"]
    n5: ["scot-referral-2025/non-specific-cancer-referral-6"]
    n6: ["scot-referral-2025/non-specific-cancer-referral-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cancer concern without a clear primary site" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Does the presentation fit a<br/>single site-specific suspected<br/>cancer pathway?"}
    n1["Use that pathway"]
    n2{"New unexplained loss of at<br/>least 5% of weight in three<br/>months or strong clinical<br/>suspicion of weight loss?"}
    n3["Explain and document the<br/>concern, then refer for rapid<br/>diagnostics or direct CT<br/>according to local access"]
    n4{"New unexplained appetite loss,<br/>fatigue, nausea, malaise or<br/>bloating for four weeks, or<br/>less with strong concern?"}
    n5{"New unexplained, unexpected or<br/>progressive pain for at least<br/>four weeks?"}
    n6["Review the evolution of<br/>symptoms and arrange follow-up"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Yes"| n3
    n4 -->|"No"| n5
    n5 -->|"Yes"| n3
    n5 -->|"No"| n6
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
