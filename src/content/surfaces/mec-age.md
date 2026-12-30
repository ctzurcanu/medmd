---
title: "Contraception by age"
license: cdc-public-domain
diagram:
  summary: "The age cutoffs for IUDs, the injection and combined hormonal methods differ."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Reproductive health"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/age-1", "cdc-usmec-2024/age-2", "cdc-usmec-2024/age-3", "cdc-usmec-2024/age-4", "cdc-usmec-2024/age-5"]
    choice1: ["cdc-usmec-2024/age-1"]
    choice2: ["cdc-usmec-2024/age-2"]
    choice3: ["cdc-usmec-2024/age-3"]
    choice4: ["cdc-usmec-2024/age-4"]
    choice5: ["cdc-usmec-2024/age-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception by age" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Age from menarche onward?"}
    assess -->|"Under 18"| choice1["Both IUDs, DMPA 2<br/>Implant, POP, CHC 1"]
    assess -->|"18–19 years"| choice2["Both IUDs 2<br/>All four non-IUD methods 1"]
    assess -->|"20–39 years"| choice3["All six methods 1"]
    assess -->|"40–45 years"| choice4["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"Over 45"| choice5["Both IUDs, Implant, POP 1<br/>DMPA, CHC 2"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
