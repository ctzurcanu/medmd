---
title: "Contraception after deep vein thrombosis or pulmonary embolism"
license: cdc-public-domain
diagram:
  summary: "Therapeutic anticoagulation includes a current or prior clot. The other branches refer to a previous clot."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Deep vein thrombosis"}, {"name": "Pulmonary embolism"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/thrombosis-1", "cdc-usmec-2024/thrombosis-2", "cdc-usmec-2024/thrombosis-3", "cdc-usmec-2024/thrombosis-4"]
    choice1: ["cdc-usmec-2024/thrombosis-1"]
    choice2: ["cdc-usmec-2024/thrombosis-2"]
    choice3: ["cdc-usmec-2024/thrombosis-3"]
    choice4: ["cdc-usmec-2024/thrombosis-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception after deep vein thrombosis or pulmonary embolism" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Anticoagulation and recurrence<br/>risk?"}
    assess -->|"Therapeutic dose, or prior<br/>clot with prophylaxis and<br/>lower risk"| choice1["Both IUDs, Implant, DMPA, POP<br/>2<br/>CHC 3"]
    assess -->|"Prior clot, prophylaxis and<br/>higher risk"| choice2["Both IUDs, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
    assess -->|"Prior clot, no anticoagulation<br/>and higher risk"| choice3["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
    assess -->|"Prior clot, no anticoagulation<br/>and lower risk"| choice4["Copper IUD 1<br/>LNG-IUD, Implant, DMPA, POP 2<br/>CHC 3"]
```

Higher risk includes thrombophilia, active cancer as defined by CDC or recurrent clots. Without anticoagulation, include estrogen-associated, pregnancy-associated or unexplained events as well.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
