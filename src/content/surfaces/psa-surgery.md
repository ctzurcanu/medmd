---
title: "Biologics around surgery for psoriatic arthritis"
license: cc-by-4.0
diagram:
  summary: "Assess procedure risk, drug half-life and postoperative healing before restarting."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-surgery-1"]
    n1: ["saudi-psa/psa-surgery-2"]
    n2: ["saudi-psa/psa-surgery-3"]
    n3: ["saudi-psa/psa-surgery-4"]
    n4: ["saudi-psa/psa-surgery-5"]
    n5: ["saudi-psa/psa-surgery-6"]
    n6: ["saudi-psa/psa-surgery-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Biologics around surgery for psoriatic arthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Plan elective surgery with the<br/>treating teams"]
    n1{"High-risk procedure?"}
    n2["Under this consensus, withhold<br/>the biologic for three to five<br/>drug half-lives before surgery"]
    n3["Agree a procedure-specific plan"]
    n4{"After surgery, is healing<br/>satisfactory with no evidence<br/>of infection?"}
    n5["Consider restarting the<br/>biologic"]
    n6["Defer restart and reassess<br/>infection and healing"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
