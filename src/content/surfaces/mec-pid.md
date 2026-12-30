---
title: "Contraception with pelvic inflammatory disease"
license: cdc-public-domain
diagram:
  summary: "For an IUD already in place, use the continuation category and assess infection treatment separately."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Pelvic inflammatory disease"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/pid-1", "cdc-usmec-2024/pid-2", "cdc-usmec-2024/pid-3"]
    choice1: ["cdc-usmec-2024/pid-1"]
    choice2: ["cdc-usmec-2024/pid-2"]
    choice3: ["cdc-usmec-2024/pid-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with pelvic inflammatory disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Current infection or previous<br/>episode?"}
    assess -->|"Current disease"| choice1["Both IUDs start 4, continue 2<br/>All four non-IUD methods 1"]
    assess -->|"Past disease followed by<br/>pregnancy"| choice2["All six methods 1"]
    assess -->|"Past disease without<br/>subsequent pregnancy"| choice3["Both IUDs 2<br/>All four non-IUD methods 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
