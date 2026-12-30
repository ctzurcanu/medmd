---
title: "Reducing psoriatic arthritis therapy in remission"
license: cc-by-4.0
diagram:
  summary: "Check remission criteria and review disease activity after a supervised dose reduction."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Follow-up", "Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-remission-taper-1"]
    n1: ["saudi-psa/psa-remission-taper-2"]
    n2: ["saudi-psa/psa-remission-taper-3"]
    n3: ["saudi-psa/psa-remission-taper-4"]
    n4: ["saudi-psa/psa-remission-taper-5"]
    n5: ["saudi-psa/psa-remission-taper-6"]
    n6: ["saudi-psa/psa-remission-taper-7"]
    n7: ["saudi-psa/psa-remission-taper-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reducing psoriatic arthritis therapy in remission" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss relapse risk before<br/>tapering"]
    n1{"Peripheral DAPSA at most 4 and<br/>axial ASDAS below 1.3 where<br/>applicable?"}
    n2{"At least six months of complete<br/>remission, normal inflammatory<br/>markers and no extra-articular<br/>features?"}
    n3["Consider reducing total<br/>exposure by 20 to 50 percent<br/>through dose or interval<br/>changes"]
    n4{"Review after eight weeks. Still<br/>in remission?"}
    n5["Review every 12 to 16 weeks.<br/>Arrange earlier contact if<br/>activity increases"]
    n6["Defer tapering and reassess<br/>disease control"]
    n7["Arrange prompt specialist<br/>review of returning disease<br/>activity"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n6
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n7
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
