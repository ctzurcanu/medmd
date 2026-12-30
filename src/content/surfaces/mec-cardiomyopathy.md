---
title: "Peripartum cardiomyopathy and contraception"
license: cdc-public-domain
diagram:
  summary: "Use the New York Heart Association functional class to separate normal or mildly impaired function from moderate or severe limitation."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Peripartum cardiomyopathy"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/cardiomyopathy-1", "cdc-usmec-2024/cardiomyopathy-2", "cdc-usmec-2024/cardiomyopathy-3"]
    choice1: ["cdc-usmec-2024/cardiomyopathy-1"]
    choice2: ["cdc-usmec-2024/cardiomyopathy-2"]
    choice3: ["cdc-usmec-2024/cardiomyopathy-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Peripartum cardiomyopathy and contraception" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Cardiac function and interval<br/>since onset?"}
    assess -->|"NYHA I or II, under six months"| choice1["Both IUDs, DMPA 2<br/>Implant, POP 1<br/>CHC 4"]
    assess -->|"NYHA I or II, six months or<br/>more"| choice2["Both IUDs, DMPA 2<br/>Implant, POP 1<br/>CHC 3"]
    assess -->|"NYHA III or IV"| choice3["Both IUDs, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
