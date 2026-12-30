---
title: "Antidepressants and contraception"
license: cdc-public-domain
diagram:
  summary: "Assess medicine interactions separately from the underlying depressive disorder."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Depression"}, {"name": "Drug interaction"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Clinical pharmacology"]
  systems: ["Reproductive system", "Nervous system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/antidepressants-1", "cdc-usmec-2024/antidepressants-2"]
    choice1: ["cdc-usmec-2024/antidepressants-1"]
    choice2: ["cdc-usmec-2024/antidepressants-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Antidepressants and contraception" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which treatment?"}
    assess -->|"Selective serotonin reuptake<br/>inhibitor"| choice1["All six methods 1"]
    assess -->|"St John’s wort"| choice2["Both IUDs, DMPA 1<br/>Implant, POP, CHC 2"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
