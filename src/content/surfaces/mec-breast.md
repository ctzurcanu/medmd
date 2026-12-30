---
title: "Contraception and breast cancer risk"
license: cdc-public-domain
diagram:
  summary: "Separate a personal history of cancer from a family history. Arrange prompt assessment of an undiagnosed mass."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Breast cancer"}, {"name": "Breast mass"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/breast-1", "cdc-usmec-2024/breast-2", "cdc-usmec-2024/breast-3", "cdc-usmec-2024/breast-4"]
    choice1: ["cdc-usmec-2024/breast-1"]
    choice2: ["cdc-usmec-2024/breast-2"]
    choice3: ["cdc-usmec-2024/breast-3"]
    choice4: ["cdc-usmec-2024/breast-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception and breast cancer risk" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Breast diagnosis or history?"}
    assess -->|"Undiagnosed breast mass"| choice1["Copper IUD 1<br/>All five hormonal methods 2"]
    assess -->|"Benign disease or family<br/>history alone"| choice2["All six methods 1"]
    assess -->|"Current breast cancer"| choice3["Copper IUD 1<br/>All five hormonal methods 4"]
    assess -->|"Past cancer, disease free for<br/>five years"| choice4["Copper IUD 1<br/>All five hormonal methods 3"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
