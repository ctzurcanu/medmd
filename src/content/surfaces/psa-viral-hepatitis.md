---
title: "Viral hepatitis and psoriatic arthritis therapy"
license: cc-by-4.0
diagram:
  summary: "Review viral reactivation risk with hepatology before choosing a biologic."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-viral-hepatitis-1"]
    n1: ["saudi-psa/psa-viral-hepatitis-2"]
    n2: ["saudi-psa/psa-viral-hepatitis-3"]
    n3: ["saudi-psa/psa-viral-hepatitis-4"]
    n4: ["saudi-psa/psa-viral-hepatitis-5"]
    n5: ["saudi-psa/psa-viral-hepatitis-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Viral hepatitis and psoriatic arthritis therapy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss benefit and risk with a<br/>hepatologist"]
    n1{"Which infection is present?<br/>Apply both reviews for<br/>coinfection"}
    n2["Ensure appropriate antiviral<br/>management before considering a<br/>biologic"]
    n3["Avoid TNF inhibitors because of<br/>reactivation risk. Review other<br/>drug classes"]
    n4["Review TNF or IL-12/23<br/>inhibition with hepatology"]
    n5["Use particular caution with<br/>IL-17 or IL-23 inhibitors<br/>because evidence is limited"]
    n0 --> n1
    n1 -->|"Hepatitis B"| n2
    n1 -->|"Hepatitis C"| n4
    n2 --> n3
    n4 --> n5
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
