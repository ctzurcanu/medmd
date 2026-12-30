---
title: "Serious infection and psoriatic arthritis biologics"
license: cc-by-4.0
diagram:
  summary: "Assess current infection separately from future risk before choosing a biologic."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-infection-risk-1"]
    n1: ["saudi-psa/psa-infection-risk-2"]
    n2: ["saudi-psa/psa-infection-risk-3"]
    n3: ["saudi-psa/psa-infection-risk-4"]
    n4: ["saudi-psa/psa-infection-risk-5"]
    n5: ["saudi-psa/psa-infection-risk-6"]
    n6: ["saudi-psa/psa-infection-risk-7"]
    n7: ["saudi-psa/psa-infection-risk-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Serious infection and psoriatic arthritis biologics" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess infection before<br/>prescribing a biologic"]
    n1{"Suspected or confirmed<br/>tuberculosis?"}
    n2["Obtain specialist tuberculosis<br/>assessment before proceeding"]
    n3{"Active infection requiring<br/>hospital care or IV<br/>antibiotics?"}
    n4["Avoid biologic treatment during<br/>serious active infection"]
    n5{"High risk of future serious<br/>infection?"}
    n6["Discuss risks and benefits.<br/>Consider an IL-23 inhibitor or<br/>apremilast when suitable"]
    n7["Proceed with usual safety and<br/>treatment selection checks"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
