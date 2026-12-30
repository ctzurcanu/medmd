---
title: "Colorectal symptoms and quantitative FIT in Scotland"
license: ogl-3.0
diagram:
  summary: "Recognise findings that bypass faecal testing and interpret the Scottish referral threshold in symptomatic care."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Colorectal cancer"}, {"name": "Anal cancer"}]
  specialties: ["General practice", "Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/colorectal-symptoms-fit-1"]
    n1: ["scot-referral-2025/colorectal-symptoms-fit-2"]
    n2: ["scot-referral-2025/colorectal-symptoms-fit-3"]
    n3: ["scot-referral-2025/colorectal-symptoms-fit-4"]
    n4: ["scot-referral-2025/colorectal-symptoms-fit-5"]
    n5: ["scot-referral-2025/colorectal-symptoms-fit-6"]
    n6: ["scot-referral-2025/colorectal-symptoms-fit-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Colorectal symptoms and quantitative FIT in Scotland" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Unexplained abdominal mass,<br/>palpable anorectal mass or<br/>unexplained anal ulcer?"}
    n1["Refer urgently to colorectal<br/>services without waiting for a<br/>stool test"]
    n2{"For symptoms qualifying for<br/>quantitative FIT, is testing<br/>based in secondary care or is<br/>the person unable or unwilling<br/>to complete it?"}
    n3["Check the quantitative result<br/>in a person with colorectal<br/>symptoms or iron deficiency<br/>anaemia"]
    n4{"At least 20 micrograms of<br/>haemoglobin per gram of stool?"}
    n5["Refer for urgent suspected<br/>cancer assessment with the<br/>numerical result"]
    n6["Use local follow-up and repeat<br/>testing guidance and review<br/>persistent concerns"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
