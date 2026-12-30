---
title: "Antiseizure medicines and contraception"
license: cdc-public-domain
diagram:
  summary: "Check the complete regimen. The combined hormonal classification for lamotrigine applies to monotherapy with combined oral contraception."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Epilepsy"}, {"name": "Drug interaction"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Clinical pharmacology"]
  systems: ["Reproductive system", "Nervous system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/antiseizure-1", "cdc-usmec-2024/antiseizure-2"]
    choice1: ["cdc-usmec-2024/antiseizure-1"]
    choice2: ["cdc-usmec-2024/antiseizure-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Antiseizure medicines and contraception" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which antiseizure medicine?"}
    assess -->|"Phenytoin, carbamazepine,<br/>barbiturates, primidone,<br/>topiramate or oxcarbazepine"| choice1["Both IUDs, DMPA 1<br/>Implant 2<br/>POP, CHC 3"]
    assess -->|"Lamotrigine"| choice2["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 3"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
