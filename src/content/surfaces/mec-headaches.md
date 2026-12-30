---
title: "Headache, migraine and contraception"
license: cdc-public-domain
diagram:
  summary: "Assess any history of aura and check other stroke risks. New headaches or substantial changes need evaluation."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Migraine"}, {"name": "Headache"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Neurology"]
  systems: ["Reproductive system", "Nervous system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/headaches-1", "cdc-usmec-2024/headaches-2", "cdc-usmec-2024/headaches-3"]
    choice1: ["cdc-usmec-2024/headaches-1"]
    choice2: ["cdc-usmec-2024/headaches-2"]
    choice3: ["cdc-usmec-2024/headaches-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Headache, migraine and contraception" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which headache type is<br/>present?"}
    assess -->|"Nonmigraine headache"| choice1["All six methods 1"]
    assess -->|"Migraine without aura,<br/>including menstrual migraine"| choice2["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"Migraine with aura"| choice3["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
