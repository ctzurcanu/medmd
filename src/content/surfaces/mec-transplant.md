---
title: "Contraception after solid organ transplant"
license: cdc-public-domain
diagram:
  summary: "Avoid CHC after transplant for Budd–Chiari syndrome even with a functioning graft."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Solid organ transplant"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Transplant medicine"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/transplant-1", "cdc-usmec-2024/transplant-2"]
    choice1: ["cdc-usmec-2024/transplant-1"]
    choice2: ["cdc-usmec-2024/transplant-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception after solid organ transplant" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Has the graft failed?"}
    assess -->|"No graft failure"| choice1["Both IUDs 1<br/>Implant, POP, CHC 2 except<br/>after transplant for<br/>Budd–Chiari syndrome, when CHC<br/>must be avoided<br/>DMPA 3 with long-term<br/>immunosuppression plus<br/>fracture risk, otherwise 2"]
    assess -->|"Graft failure"| choice2["Both IUDs start 2, continue 1<br/>Implant, POP 2<br/>DMPA 3 with long-term<br/>immunosuppression plus<br/>fracture risk, otherwise 2<br/>CHC 4"]
```

DMPA is category 3 with long-term immunosuppression plus a history of nontraumatic fracture or risk factors for one. Otherwise DMPA is category 2. Do not use CHC after transplantation for Budd–Chiari syndrome.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
