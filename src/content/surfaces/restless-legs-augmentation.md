---
title: "Worsening restless legs during dopaminergic treatment"
license: cc-by-4.0
diagram:
  summary: "Distinguish treatment-related worsening from mimics before adjusting therapy."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Restless legs syndrome"}]
  specialties: ["Neurology", "Sleep medicine"]
  systems: ["Nervous system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["rls-dgn-2024/restless-legs-augmentation-1"]
    n1: ["rls-dgn-2024/restless-legs-augmentation-2"]
    n2: ["rls-dgn-2024/restless-legs-augmentation-3"]
    n3: ["rls-dgn-2024/restless-legs-augmentation-4"]
    n4: ["rls-dgn-2024/restless-legs-augmentation-5"]
    n5: ["rls-dgn-2024/restless-legs-augmentation-6"]
    n6: ["rls-dgn-2024/restless-legs-augmentation-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Worsening restless legs during dopaminergic treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Worsening restless legs while<br/>taking dopaminergic treatment"]
    n1["Review whether symptoms begin<br/>about two hours earlier,<br/>spread, intensify and respond<br/>less to medication"]
    n2["Exclude mimics and<br/>opioid-induced hyperalgesia"]
    n3{"Is the pattern consistent with<br/>augmentation?"}
    n4["Check iron status and review<br/>dopaminergic dosing with the<br/>treating team"]
    n5["If ferritin is at most 75<br/>micrograms per litre or<br/>transferrin saturation below<br/>20%, address iron deficiency as<br/>part of staged management"]
    n6["Reassess the cause before<br/>changing therapy"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
```

Independent English adaptation of [Trenkwalder et al. (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11539677/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The recommendations have been selected and reworded.
