---
title: "Contraception with cervical disease"
license: cdc-public-domain
diagram:
  summary: "For cervical cancer awaiting treatment, identify whether the person already has an IUD."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Cervical cancer"}, {"name": "Cervical intraepithelial neoplasia"}, {"name": "Cervical ectropion"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/cervix-1", "cdc-usmec-2024/cervix-2", "cdc-usmec-2024/cervix-3"]
    choice1: ["cdc-usmec-2024/cervix-1"]
    choice2: ["cdc-usmec-2024/cervix-2"]
    choice3: ["cdc-usmec-2024/cervix-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with cervical disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which cervical finding?"}
    assess -->|"Ectropion"| choice1["All six methods 1"]
    assess -->|"Intraepithelial neoplasia"| choice2["Copper IUD, POP 1<br/>LNG-IUD, Implant, DMPA, CHC 2"]
    assess -->|"Cancer awaiting treatment"| choice3["Both IUDs start 4, continue 2<br/>Implant, DMPA, CHC 2<br/>POP 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
