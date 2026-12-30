---
title: "Demyelinating disease and TNF inhibitors"
license: cc-by-4.0
diagram:
  summary: "Distinguish symptoms developing on treatment from personal and family history."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-demyelination-1"]
    n1: ["saudi-psa/psa-demyelination-2"]
    n2: ["saudi-psa/psa-demyelination-3"]
    n3: ["saudi-psa/psa-demyelination-4"]
    n4: ["saudi-psa/psa-demyelination-5"]
    n5: ["saudi-psa/psa-demyelination-6"]
    n6: ["saudi-psa/psa-demyelination-7"]
    n7: ["saudi-psa/psa-demyelination-8"]
    n8: ["saudi-psa/psa-demyelination-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Demyelinating disease and TNF inhibitors" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Before or during TNF inhibition<br/>for psoriatic arthritis, check<br/>for demyelinating disease"]
    n1{"Confirmed new demyelination<br/>while receiving a TNF<br/>inhibitor?"}
    n2["Stop the TNF inhibitor and<br/>avoid rechallenge with this<br/>class"]
    n3{"Personal history of<br/>demyelinating disease?"}
    n4["TNF inhibition is<br/>contraindicated"]
    n5["Assess a non-TNF biologic, such<br/>as an IL-17 inhibitor if<br/>otherwise suitable"]
    n6{"First-degree relative with<br/>multiple sclerosis or another<br/>demyelinating disease?"}
    n7["Prefer a suitable alternative<br/>to TNF inhibition when<br/>available"]
    n8["Continue routine eligibility<br/>assessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
