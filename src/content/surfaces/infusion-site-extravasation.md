---
title: "Suspected extravasation of an intravenous medicine"
license: cc-by-4.0
diagram:
  summary: "Initiate the medicine-specific response and document the affected area for serial review. This pathway concerns drugs and excludes radiology contrast."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Drug extravasation"}]
  specialties: ["Oncology", "Nursing"]
  systems: ["Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["infusion-extravasation/infusion-site-extravasation-1"]
    n1: ["infusion-extravasation/infusion-site-extravasation-2"]
    n2: ["infusion-extravasation/infusion-site-extravasation-3"]
    n3: ["infusion-extravasation/infusion-site-extravasation-4"]
    n4: ["infusion-extravasation/infusion-site-extravasation-5"]
    n5: ["infusion-extravasation/infusion-site-extravasation-6"]
    n6: ["infusion-extravasation/infusion-site-extravasation-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected extravasation of an intravenous medicine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected drug leakage into<br/>surrounding tissue"]
    n1["Stop the infusion immediately<br/>and activate the local<br/>extravasation response"]
    n2["Disconnect the tubing and<br/>aspirate residual drug through<br/>the cannula. Notify the<br/>responsible clinician"]
    n3{"Does the specific drug protocol<br/>identify an antidote?"}
    n4["Arrange the indicated antidote<br/>promptly under that protocol"]
    n5["Assess the site, consider<br/>elevation and protect the area<br/>with a sterile dressing"]
    n6["Document the drug, time,<br/>estimated amount, symptoms,<br/>site and treatment and reassess<br/>each shift"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n5
    n5 --> n6
```

Independent adaptation of selected text from [Kim et al. (2020)](https://doi.org/10.3352/jeehp.2020.17.21) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
