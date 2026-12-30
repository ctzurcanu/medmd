---
title: "HIV status and contraceptive choice"
license: cdc-public-domain
diagram:
  summary: "Assess HIV status separately from interactions with the individual antiretrovirals."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "HIV infection"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/hiv-1", "cdc-usmec-2024/hiv-2"]
    choice1: ["cdc-usmec-2024/hiv-1"]
    choice2: ["cdc-usmec-2024/hiv-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV status and contraceptive choice" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"HIV status and treatment?"}
    assess -->|"High risk without infection,<br/>or clinically well on<br/>antiretroviral therapy"| choice1["All six methods 1"]
    assess -->|"HIV and either unwell or<br/>without antiretroviral<br/>treatment"| choice2["Both IUDs start 2, continue 1<br/>All four non-IUD methods 1"]
```

Check the full HIV regimen for interactions with contraception.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
