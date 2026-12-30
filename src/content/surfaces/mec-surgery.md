---
title: "Surgery and contraceptive choice"
license: cdc-public-domain
diagram:
  summary: "Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Surgery"}, {"name": "Immobility"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/surgery-1", "cdc-usmec-2024/surgery-2", "cdc-usmec-2024/surgery-3"]
    choice1: ["cdc-usmec-2024/surgery-1"]
    choice2: ["cdc-usmec-2024/surgery-2"]
    choice3: ["cdc-usmec-2024/surgery-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Surgery and contraceptive choice" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Extent of surgery and expected<br/>immobility?"}
    assess -->|"Minor without immobilization"| choice1["All six methods 1"]
    assess -->|"Major without prolonged<br/>immobilization"| choice2["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"Major with prolonged<br/>immobilization"| choice3["Both IUDs, Implant, POP 1<br/>DMPA 2<br/>CHC 4"]
```

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
