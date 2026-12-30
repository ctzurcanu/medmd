---
title: "Thrombophilia and superficial venous disease"
license: cdc-public-domain
diagram:
  summary: "For a personal history of deep vein thrombosis or pulmonary embolism use the separate anticoagulation assessment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Thrombophilia"}, {"name": "Superficial venous thrombosis"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/venous-risk-1", "cdc-usmec-2024/venous-risk-2", "cdc-usmec-2024/venous-risk-3", "cdc-usmec-2024/venous-risk-4"]
    choice1: ["cdc-usmec-2024/venous-risk-1"]
    choice2: ["cdc-usmec-2024/venous-risk-2"]
    choice3: ["cdc-usmec-2024/venous-risk-3"]
    choice4: ["cdc-usmec-2024/venous-risk-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Thrombophilia and superficial venous disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which clot risk is present?"}
    assess -->|"First-degree family history of<br/>DVT or pulmonary embolism"| choice1["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"Known thrombophilia"| choice2["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
    assess -->|"Varicose veins"| choice3["All six methods 1"]
    assess -->|"Current or previous<br/>superficial venous thrombosis"| choice4["Both IUDs, Implant, POP 1<br/>DMPA 2<br/>CHC 3"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
