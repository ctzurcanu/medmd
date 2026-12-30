---
title: "Cardiac risk when treating psoriatic arthritis"
license: cc-by-4.0
diagram:
  summary: "Check heart failure severity and cardiovascular risk when considering TNF or JAK inhibitors."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-heart-risk-1"]
    n1: ["saudi-psa/psa-heart-risk-2"]
    n2: ["saudi-psa/psa-heart-risk-3"]
    n3: ["saudi-psa/psa-heart-risk-4"]
    n4: ["saudi-psa/psa-heart-risk-5"]
    n5: ["saudi-psa/psa-heart-risk-6"]
    n6: ["saudi-psa/psa-heart-risk-7"]
    n7: ["saudi-psa/psa-heart-risk-8"]
    n8: ["saudi-psa/psa-heart-risk-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cardiac risk when treating psoriatic arthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check cardiovascular risk and<br/>heart failure symptoms"]
    n1{"Heart failure worsening on a<br/>TNF inhibitor?"}
    n2["Assess other causes with<br/>cardiology and consider<br/>discontinuation"]
    n3{"NYHA class III or IV heart<br/>failure?"}
    n4["Avoid TNF inhibitors"]
    n5["Review prior cardiac events<br/>when choosing a biologic"]
    n6{"High cardiovascular risk?"}
    n7["Avoid JAK inhibitors under this<br/>consensus"]
    n8["Continue individual drug safety<br/>assessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
