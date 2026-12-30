---
title: "Contraception after abortion or miscarriage"
license: cdc-public-domain
diagram:
  summary: "Assess sepsis before applying the trimester-specific recommendations."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Miscarriage"}, {"name": "Abortion"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/abortion-1", "cdc-usmec-2024/abortion-2", "cdc-usmec-2024/abortion-3", "cdc-usmec-2024/abortion-4"]
    choice1: ["cdc-usmec-2024/abortion-1"]
    choice2: ["cdc-usmec-2024/abortion-2"]
    choice3: ["cdc-usmec-2024/abortion-3"]
    choice4: ["cdc-usmec-2024/abortion-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception after abortion or miscarriage" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which circumstance applies?"}
    assess -->|"Immediately after septic<br/>abortion"| choice1["Both IUDs 4<br/>All four non-IUD methods 1"]
    assess -->|"First trimester, procedural or<br/>spontaneous without<br/>intervention"| choice2["All six methods 1"]
    assess -->|"First trimester, medication<br/>abortion"| choice3["Both IUDs, Implant, POP, CHC 1<br/>DMPA 2 with mifepristone,<br/>otherwise 1"]
    assess -->|"Second trimester, nonseptic"| choice4["Both IUDs 2<br/>All four non-IUD methods 1"]
```

DMPA given with mifepristone in the first trimester is category 2 and may reduce abortion effectiveness. After completion or without mifepristone it is category 1. Confirm abortion completion before IUD placement.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
