---
title: "Psoriatic arthritis with uveitis or bowel inflammation"
license: cc-by-4.0
diagram:
  summary: "Identify treatment conflicts when eye or bowel disease accompanies arthritis."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-eye-bowel-1"]
    n1: ["saudi-psa/psa-eye-bowel-2"]
    n2: ["saudi-psa/psa-eye-bowel-3"]
    n3: ["saudi-psa/psa-eye-bowel-4"]
    n4: ["saudi-psa/psa-eye-bowel-5"]
    n5: ["saudi-psa/psa-eye-bowel-6"]
    n6: ["saudi-psa/psa-eye-bowel-7"]
    n7: ["saudi-psa/psa-eye-bowel-8"]
    n8: ["saudi-psa/psa-eye-bowel-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Psoriatic arthritis with uveitis or bowel inflammation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess eye and bowel<br/>involvement before choosing a<br/>biologic"]
    n1{"Uveitis present?"}
    n2["Consider a monoclonal TNF<br/>inhibitor. Switch from<br/>etanercept if uveitis develops<br/>on it"]
    n3{"Inflammatory bowel disease<br/>present?"}
    n4["Consult gastroenterology about<br/>agents effective for both<br/>conditions"]
    n5{"Active bowel inflammation?"}
    n6["Complete the other drug safety<br/>checks"]
    n7["Avoid IL-17 inhibitors and<br/>discuss options such as<br/>monoclonal TNF inhibition"]
    n8["Consider a monoclonal TNF<br/>inhibitor or IL-12/23 blockade<br/>if appropriate"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
    n5 -->|"Yes"| n7
    n5 -->|"No"| n8
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
