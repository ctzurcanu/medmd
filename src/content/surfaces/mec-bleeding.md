---
title: "Contraception with vaginal bleeding"
license: cdc-public-domain
diagram:
  summary: "Consider unexplained bleeding suspicious for serious disease first. Check whether an IUD is being started or continued."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Abnormal uterine bleeding"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/bleeding-1", "cdc-usmec-2024/bleeding-2", "cdc-usmec-2024/bleeding-3"]
    choice1: ["cdc-usmec-2024/bleeding-1"]
    choice2: ["cdc-usmec-2024/bleeding-2"]
    choice3: ["cdc-usmec-2024/bleeding-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with vaginal bleeding" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"What is the bleeding pattern?"}
    assess -->|"Suspicious for serious disease<br/>and still unevaluated"| choice1["Both IUDs start 4, continue 2<br/>Implant, DMPA 3<br/>POP, CHC 2"]
    assess -->|"Irregular without heavy<br/>bleeding"| choice2["Both IUDs, CHC 1<br/>Implant, DMPA, POP 2"]
    assess -->|"Heavy or prolonged after<br/>assessment"| choice3["Copper IUD, Implant, DMPA, POP<br/>2<br/>LNG-IUD start 1, continue 2<br/>CHC 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
