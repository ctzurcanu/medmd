---
title: "Community-led education in kidney disease"
license: cc-by-4.0
diagram:
  summary: "Match language, peer support and allied health care to the individual at every stage."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "General practice"]
  systems: ["Urinary system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-first-nations-2023/ckd-first-nations-education-1"]
    n1: ["cari-first-nations-2023/ckd-first-nations-education-2"]
    n2: ["cari-first-nations-2023/ckd-first-nations-education-3"]
    n3: ["cari-first-nations-2023/ckd-first-nations-education-4"]
    n4: ["cari-first-nations-2023/ckd-first-nations-education-5"]
    n5: ["cari-first-nations-2023/ckd-first-nations-education-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Community-led education in kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Offer support from the first<br/>kidney care visit at any<br/>disease stage"]
    n1["Ask about language, learning<br/>preferences and community<br/>priorities"]
    n2{"Is language support needed?"}
    n3["Arrange an interpreter and<br/>material in the preferred<br/>language"]
    n4["Choose community-led learning<br/>options such as peer<br/>storytelling or practical food<br/>sessions"]
    n5["Connect the person with<br/>relevant allied health services<br/>and review support over time"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
```

Adapted from Tunnicliffe et al., Medical Journal of Australia 219 (2023), [Recommendations for culturally safe clinical kidney care for First Nations Australians: a guideline summary](https://doi.org/10.5694/mja2.52114), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected and reworded the recommendations for this flowchart.
