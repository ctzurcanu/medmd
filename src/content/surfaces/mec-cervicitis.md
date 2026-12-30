---
title: "Contraception with cervicitis or vaginitis"
license: cdc-public-domain
diagram:
  summary: "Separate a current cervical infection from vaginitis, including trichomoniasis and bacterial vaginosis."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Cervicitis"}, {"name": "Vaginitis"}, {"name": "Gonorrhea"}, {"name": "Chlamydia"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/cervicitis-1", "cdc-usmec-2024/cervicitis-2"]
    choice1: ["cdc-usmec-2024/cervicitis-1"]
    choice2: ["cdc-usmec-2024/cervicitis-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with cervicitis or vaginitis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which infection or risk is<br/>present?"}
    assess -->|"Purulent cervicitis, chlamydia<br/>or gonorrhea"| choice1["Both IUDs start 4, continue 2<br/>All four non-IUD methods 1"]
    assess -->|"Vaginitis or other STI risk<br/>factors"| choice2["Both IUDs 2<br/>All four non-IUD methods 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
