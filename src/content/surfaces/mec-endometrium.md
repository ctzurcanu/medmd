---
title: "Contraception with endometrial or ovarian disease"
license: cdc-public-domain
diagram:
  summary: "Distinguish endometrial cancer from hyperplasia before placing an IUD."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Endometrial hyperplasia"}, {"name": "Endometrial cancer"}, {"name": "Ovarian cancer"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/endometrium-1", "cdc-usmec-2024/endometrium-2"]
    choice1: ["cdc-usmec-2024/endometrium-1"]
    choice2: ["cdc-usmec-2024/endometrium-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with endometrial or ovarian disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which diagnosis applies?"}
    assess -->|"Endometrial hyperplasia or<br/>ovarian cancer"| choice1["All six methods 1"]
    assess -->|"Endometrial cancer"| choice2["Both IUDs start 4, continue 2<br/>All four non-IUD methods 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
