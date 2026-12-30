---
title: "Contraception with kidney disease"
license: cdc-public-domain
diagram:
  summary: "Check dialysis type before placing a copper IUD. Known hyperkalemia changes eligibility for a drospirenone pill."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Chronic kidney disease"}, {"name": "Nephrotic syndrome"}, {"name": "Dialysis"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Nephrology"]
  systems: ["Reproductive system", "Urinary system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/kidneys-1", "cdc-usmec-2024/kidneys-2"]
    choice1: ["cdc-usmec-2024/kidneys-1"]
    choice2: ["cdc-usmec-2024/kidneys-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which kidney condition<br/>applies?"}
    assess -->|"Current nephrotic syndrome or<br/>hemodialysis"| choice1["Copper IUD 1<br/>LNG-IUD, Implant 2<br/>DMPA 3<br/>POP 2<br/>Drospirenone POP with known<br/>hyperkalemia 4<br/>CHC 4"]
    assess -->|"Peritoneal dialysis"| choice2["Copper IUD start 2, continue 1<br/>LNG-IUD, Implant 2<br/>DMPA 3<br/>POP 2<br/>Drospirenone POP with known<br/>hyperkalemia 4<br/>CHC 4"]
```

For a drospirenone progestin-only pill, review potassium and the specific product label. The hyperkalemia exception takes priority.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
