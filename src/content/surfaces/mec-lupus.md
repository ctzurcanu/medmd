---
title: "Contraception with systemic lupus"
license: cdc-public-domain
diagram:
  summary: "Apply each relevant branch and review additional cardiovascular risks. A missing antibody result is grouped with a positive result."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Systemic lupus erythematosus"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Rheumatology"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/lupus-1", "cdc-usmec-2024/lupus-2", "cdc-usmec-2024/lupus-3", "cdc-usmec-2024/lupus-4"]
    choice1: ["cdc-usmec-2024/lupus-1"]
    choice2: ["cdc-usmec-2024/lupus-2"]
    choice3: ["cdc-usmec-2024/lupus-3"]
    choice4: ["cdc-usmec-2024/lupus-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with systemic lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which lupus complications or<br/>treatment apply?"}
    assess -->|"Antiphospholipid antibodies<br/>positive or unknown"| choice1["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
    assess -->|"Severe thrombocytopenia"| choice2["Copper IUD, DMPA start 3,<br/>continue 2<br/>LNG-IUD, Implant, POP, CHC 2"]
    assess -->|"Immunosuppressive treatment"| choice3["Copper IUD start 2, continue 1<br/>All five hormonal methods 2"]
    assess -->|"None of these"| choice4["Copper IUD 1<br/>All five hormonal methods 2"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
