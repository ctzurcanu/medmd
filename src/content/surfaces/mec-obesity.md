---
title: "Obesity and contraception after bariatric surgery"
license: cdc-public-domain
diagram:
  summary: "Check both body mass index in kg/m² and surgical history. After malabsorptive procedures the combined pill differs from the patch or ring."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Obesity"}, {"name": "Bariatric surgery"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Endocrinology"]
  systems: ["Reproductive system", "Endocrine system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/obesity-1", "cdc-usmec-2024/obesity-2", "cdc-usmec-2024/obesity-3", "cdc-usmec-2024/obesity-4"]
    choice1: ["cdc-usmec-2024/obesity-1"]
    choice2: ["cdc-usmec-2024/obesity-2"]
    choice3: ["cdc-usmec-2024/obesity-3"]
    choice4: ["cdc-usmec-2024/obesity-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Obesity and contraception after bariatric surgery" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which age or surgical factor<br/>applies?"}
    assess -->|"BMI at least 30 in adults"| choice1["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"BMI at least 30 from menarche<br/>to age under 18"| choice2["Both IUDs, Implant, POP 1<br/>DMPA, CHC 2"]
    assess -->|"Restrictive bariatric surgery"| choice3["All six methods 1"]
    assess -->|"Malabsorptive bariatric<br/>surgery"| choice4["Both IUDs, Implant, DMPA 1<br/>POP 3<br/>Combined pill 3<br/>Patch and ring 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
