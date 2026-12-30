---
title: "Blood pressure and contraceptive choice"
license: cdc-public-domain
diagram:
  summary: "Use properly measured pressures in mm Hg. Check for severe hypertension or vascular disease before applying the lower pressure category."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Hypertension"}, {"name": "Cardiovascular disease"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/hypertension-1", "cdc-usmec-2024/hypertension-2", "cdc-usmec-2024/hypertension-3", "cdc-usmec-2024/hypertension-4"]
    choice1: ["cdc-usmec-2024/hypertension-1"]
    choice2: ["cdc-usmec-2024/hypertension-2"]
    choice3: ["cdc-usmec-2024/hypertension-3"]
    choice4: ["cdc-usmec-2024/hypertension-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Blood pressure and contraceptive choice" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which blood pressure or<br/>vascular finding applies?"}
    assess -->|"Past pregnancy hypertension,<br/>currently normal"| choice1["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
    assess -->|"Controlled or 140–159 systolic<br/>or 90–99 diastolic"| choice2["Both IUDs, Implant, POP 1<br/>DMPA 2<br/>CHC 3"]
    assess -->|"At least 160 systolic or 100<br/>diastolic, or vascular disease"| choice3["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
    assess -->|"Multiple major atherosclerotic<br/>risks"| choice4["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 3/4"]
```

One reading does not diagnose hypertension. Assess multiple cardiovascular risk factors together.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
