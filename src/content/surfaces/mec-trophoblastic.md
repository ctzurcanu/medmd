---
title: "Contraception after molar pregnancy"
license: cdc-public-domain
diagram:
  summary: "For suspected disease, assess uterine size immediately after evacuation. For confirmed disease, assess serial hCG and possible intrauterine disease."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Gestational trophoblastic disease"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/trophoblastic-1", "cdc-usmec-2024/trophoblastic-2", "cdc-usmec-2024/trophoblastic-3", "cdc-usmec-2024/trophoblastic-4"]
    choice1: ["cdc-usmec-2024/trophoblastic-1"]
    choice2: ["cdc-usmec-2024/trophoblastic-2"]
    choice3: ["cdc-usmec-2024/trophoblastic-3"]
    choice4: ["cdc-usmec-2024/trophoblastic-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception after molar pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Disease status after<br/>evacuation?"}
    assess -->|"Suspected, first trimester<br/>size, or confirmed with<br/>normalized hCG"| choice1["All six methods 1"]
    assess -->|"Suspected, second trimester<br/>size"| choice2["Both IUDs 2<br/>All four non-IUD methods 1"]
    assess -->|"Confirmed, falling hCG or<br/>persistent elevation or<br/>malignancy without uterine<br/>disease"| choice3["Both IUDs start 2, continue 1<br/>All four non-IUD methods 1"]
    assess -->|"Confirmed, persistent<br/>elevation or malignancy with<br/>suspected or proven uterine<br/>disease"| choice4["Both IUDs start 4, continue 2<br/>All four non-IUD methods 1"]
```

These classifications assume close medical supervision and hCG follow-up.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
