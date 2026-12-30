---
title: "Follow-up of a well newborn after hearing screening"
license: cc-by-4.0
diagram:
  summary: "Plan repeat testing and referral after a hearing screen in the well-baby nursery."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hearing loss"}]
  specialties: ["Otolaryngology", "Audiology"]
  systems: ["Sense organs"]
  stages: ["Screening"]
  patients: ["Newborns", "Infants"]
  boxes:
    n0: ["brazil-hearing-eval/newborn-hearing-retest-1"]
    n1: ["brazil-hearing-eval/newborn-hearing-retest-2"]
    n2: ["brazil-hearing-eval/newborn-hearing-retest-3"]
    n3: ["brazil-hearing-eval/newborn-hearing-retest-4"]
    n4: ["brazil-hearing-eval/newborn-hearing-retest-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Follow-up of a well newborn after hearing screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Did the infant pass the first<br/>hearing screen in both ears?"}
    n1["Monitor hearing and language<br/>milestones because delayed loss<br/>can follow a normal screen"]
    n2["Retest before one month of age,<br/>preferably before hospital<br/>discharge"]
    n3{"Did both ears pass the repeat<br/>evaluation?"}
    n4["Arrange immediate<br/>otolaryngology referral and<br/>diagnostic hearing tests even<br/>if only one ear failed"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 --> n3
    n3 -->|"Yes"| n1
    n3 -->|"No"| n4
```

Independent adaptation of selected text from [Silva et al. (2023)](https://doi.org/10.1016/j.bjorl.2022.11.002) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
