---
title: "Contraception and pregnancy history"
license: cdc-public-domain
diagram:
  summary: "Check pregnancy status before IUD placement. Consider each relevant history separately."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Pregnancy"}, {"name": "Ectopic pregnancy"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/history-1", "cdc-usmec-2024/history-2", "cdc-usmec-2024/history-3", "cdc-usmec-2024/history-4"]
    choice1: ["cdc-usmec-2024/history-1"]
    choice2: ["cdc-usmec-2024/history-2"]
    choice3: ["cdc-usmec-2024/history-3"]
    choice4: ["cdc-usmec-2024/history-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception and pregnancy history" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which history applies?"}
    assess -->|"Currently pregnant"| choice1["Both IUDs 4<br/>All four non-IUD methods not<br/>applicable"]
    assess -->|"No previous birth"| choice2["Both IUDs 2<br/>All four non-IUD methods 1"]
    assess -->|"Previous birth or past pelvic<br/>surgery"| choice3["All six methods 1"]
    assess -->|"Previous ectopic pregnancy"| choice4["Both IUDs, Implant, DMPA, CHC<br/>1<br/>POP 2"]
```

In pregnancy the IUD classification concerns placement. An IUD already in place during pregnancy needs separate evaluation.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
