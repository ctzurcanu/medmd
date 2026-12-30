---
title: "Contraception with anemia or a hemoglobin disorder"
license: cdc-public-domain
diagram:
  summary: "Check disease severity and clot risk before using an injection in sickle cell disease."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Thalassemia"}, {"name": "Sickle cell disease"}, {"name": "Iron deficiency anemia"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Hematology"]
  systems: ["Reproductive system", "Blood"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/anemia-1", "cdc-usmec-2024/anemia-2"]
    choice1: ["cdc-usmec-2024/anemia-1"]
    choice2: ["cdc-usmec-2024/anemia-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with anemia or a hemoglobin disorder" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which blood disorder?"}
    assess -->|"Thalassemia or iron deficiency<br/>anemia"| choice1["Copper IUD 2<br/>All five hormonal methods 1"]
    assess -->|"Sickle cell disease"| choice2["Copper IUD 2<br/>LNG-IUD, Implant, POP 1<br/>DMPA 2/3<br/>CHC 4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
