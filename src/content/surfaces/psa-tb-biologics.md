---
title: "Tuberculosis and biologic treatment for psoriatic arthritis"
license: cc-by-4.0
diagram:
  summary: "Distinguish latent infection, active disease and tuberculosis diagnosed during therapy."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-tb-biologics-1"]
    n1: ["saudi-psa/psa-tb-biologics-2"]
    n2: ["saudi-psa/psa-tb-biologics-3"]
    n3: ["saudi-psa/psa-tb-biologics-4"]
    n4: ["saudi-psa/psa-tb-biologics-5"]
    n5: ["saudi-psa/psa-tb-biologics-6"]
    n6: ["saudi-psa/psa-tb-biologics-7"]
    n7: ["saudi-psa/psa-tb-biologics-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tuberculosis and biologic treatment for psoriatic arthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess tuberculosis status with<br/>a TB specialist"]
    n1{"Which situation applies?"}
    n2["Start preventive treatment at<br/>least one month before<br/>considering a biologic"]
    n3["Monitor every three months<br/>during treatment"]
    n4{"Treat active TB. At least three<br/>months of therapy, clinical<br/>improvement and negative<br/>cultures?"}
    n5["Discuss eligibility with the TB<br/>specialist before starting"]
    n6["Give a full TB treatment course<br/>and review whether the biologic<br/>can continue with the TB<br/>specialist"]
    n7["Defer biologic initiation and<br/>continue TB care"]
    n0 --> n1
    n1 -->|"Latent infection"| n2
    n1 -->|"Active before biologic"| n4
    n1 -->|"New during treatment"| n6
    n2 --> n3
    n4 -->|"All met"| n5
    n4 -->|"Any missing"| n7
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
