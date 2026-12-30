---
title: "Contraception with rheumatoid arthritis"
license: cdc-public-domain
diagram:
  summary: "Assess the effect of treatment on IUD placement and review fracture risk before choosing the injection."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Rheumatoid arthritis"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Rheumatology"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/arthritis-1", "cdc-usmec-2024/arthritis-2"]
    choice1: ["cdc-usmec-2024/arthritis-1"]
    choice2: ["cdc-usmec-2024/arthritis-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with rheumatoid arthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Receiving immunosuppression?"}
    assess -->|"No"| choice1["Both IUDs, Implant, POP 1<br/>DMPA, CHC 2"]
    assess -->|"Yes"| choice2["Both IUDs start 2, continue 1<br/>Implant, POP 1<br/>DMPA 3 with long-term<br/>corticosteroids plus fracture<br/>risk, otherwise 2<br/>CHC 2"]
```

For long-term corticosteroid treatment with a history of nontraumatic fracture or risk factors for one, DMPA is category 3. Otherwise it is category 2.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
