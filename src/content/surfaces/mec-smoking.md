---
title: "Smoking and contraceptive choice"
license: cdc-public-domain
diagram:
  summary: "Assess smokers by age and daily cigarette use. Other cardiovascular risk factors need a separate assessment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Tobacco use"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/smoking-1", "cdc-usmec-2024/smoking-2", "cdc-usmec-2024/smoking-3"]
    choice1: ["cdc-usmec-2024/smoking-1"]
    choice2: ["cdc-usmec-2024/smoking-2"]
    choice3: ["cdc-usmec-2024/smoking-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Smoking and contraceptive choice" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Age and daily cigarette use?"}
    assess -->|"Under 35 years"| choice1["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"35 or older, fewer than 15<br/>cigarettes"| choice2["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 3"]
    assess -->|"35 or older, at least 15<br/>cigarettes"| choice3["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
