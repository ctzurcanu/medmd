---
title: "Which keratinocyte lesions need urgent referral?"
license: ogl-3.0
diagram:
  summary: "Assess rapidly growing or destructive lesions and identify high-risk basal cell disease."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cutaneous squamous cell carcinoma"}, {"name": "Basal cell carcinoma"}]
  specialties: ["General practice", "Dermatology"]
  systems: ["Skin"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/keratinocyte-lesion-referral-1"]
    n1: ["scot-referral-2025/keratinocyte-lesion-referral-2"]
    n2: ["scot-referral-2025/keratinocyte-lesion-referral-3"]
    n3: ["scot-referral-2025/keratinocyte-lesion-referral-4"]
    n4: ["scot-referral-2025/keratinocyte-lesion-referral-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Which keratinocyte lesions need urgent referral?" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check rapid growth, tenderness,<br/>thickening, ulceration,<br/>bleeding and background actinic<br/>damage"]
    n1{"Possible squamous cell<br/>carcinoma or an unexplained<br/>lesion in an immunocompromised<br/>person?"}
    n2["Refer through the local urgent<br/>skin cancer pathway"]
    n3{"Possible basal cell invasion<br/>around the eye, ear canal,<br/>nerve or major vessel, or<br/>biopsy showing high-risk basal<br/>cell cancer?"}
    n4["Check for other signs of<br/>malignancy and use local skin<br/>lesion guidance"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
