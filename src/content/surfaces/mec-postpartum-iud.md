---
title: "IUD placement after delivery"
license: cdc-public-domain
diagram:
  summary: "After vaginal or cesarean birth, assess for sepsis first. The early period includes placement within ten minutes of placental delivery."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Postpartum care"}, {"name": "Postpartum sepsis"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/postpartum-iud-1", "cdc-usmec-2024/postpartum-iud-2", "cdc-usmec-2024/postpartum-iud-3"]
    choice1: ["cdc-usmec-2024/postpartum-iud-1"]
    choice2: ["cdc-usmec-2024/postpartum-iud-2"]
    choice3: ["cdc-usmec-2024/postpartum-iud-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "IUD placement after delivery" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Sepsis or time since delivery?"}
    assess -->|"Postpartum sepsis"| choice1["Both IUDs 4"]
    assess -->|"No sepsis and under four weeks"| choice2["Both IUDs 2"]
    assess -->|"No sepsis and at least four<br/>weeks"| choice3["Both IUDs 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
