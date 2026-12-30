---
title: "When a possible brain tumour needs same-day referral"
license: ogl-3.0
diagram:
  summary: "Separate emergency neurological features from an urgent cancer referral for a concerning headache."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Brain tumour"}]
  specialties: ["General practice", "Neurology"]
  systems: ["Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/brain-cancer-referral-1"]
    n1: ["scot-referral-2025/brain-cancer-referral-2"]
    n2: ["scot-referral-2025/brain-cancer-referral-3"]
    n3: ["scot-referral-2025/brain-cancer-referral-4"]
    n4: ["scot-referral-2025/brain-cancer-referral-5"]
    n5: ["scot-referral-2025/brain-cancer-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When a possible brain tumour needs same-day referral" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected brain or central<br/>nervous system tumour"]
    n1{"At least two of new headache,<br/>new seizure, papilloedema and<br/>new focal deficit?"}
    n2["Refer as an emergency today<br/>without waiting for outpatient<br/>imaging"]
    n3{"Concerning headache with<br/>cognitive or personality<br/>change, previous cancer or HIV?"}
    n4["Use the urgent suspected cancer<br/>pathway"]
    n5["Review other urgent causes and<br/>arrange urgent eye assessment<br/>if disc swelling or visual<br/>field loss is uncertain"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
