---
title: "Contraception with neurologic or depressive disorders"
license: cdc-public-domain
diagram:
  summary: "Assess the condition separately from interactions with antiseizure medicines and antidepressants."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Epilepsy"}, {"name": "Multiple sclerosis"}, {"name": "Depression"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Neurology"]
  systems: ["Reproductive system", "Nervous system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/neurology-1", "cdc-usmec-2024/neurology-2", "cdc-usmec-2024/neurology-3"]
    choice1: ["cdc-usmec-2024/neurology-1"]
    choice2: ["cdc-usmec-2024/neurology-2"]
    choice3: ["cdc-usmec-2024/neurology-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with neurologic or depressive disorders" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Diagnosis and mobility?"}
    assess -->|"Epilepsy or depressive<br/>disorder"| choice1["All six methods 1"]
    assess -->|"Multiple sclerosis without<br/>prolonged immobility"| choice2["Both IUDs, Implant, POP, CHC 1<br/>DMPA 2"]
    assess -->|"Multiple sclerosis with<br/>prolonged immobility"| choice3["Both IUDs, Implant, POP 1<br/>DMPA 2<br/>CHC 3"]
```

Check [antiseizure medicine interactions](../mec-antiseizure/) separately.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
