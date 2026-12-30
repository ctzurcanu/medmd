---
title: "Hormonal contraception without breastfeeding"
license: cdc-public-domain
diagram:
  summary: "Assess non-IUD methods for a person who is not breastfeeding."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Postpartum care"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/postpartum-1", "cdc-usmec-2024/postpartum-2", "cdc-usmec-2024/postpartum-3", "cdc-usmec-2024/postpartum-4"]
    choice1: ["cdc-usmec-2024/postpartum-1"]
    choice2: ["cdc-usmec-2024/postpartum-2"]
    choice3: ["cdc-usmec-2024/postpartum-3"]
    choice4: ["cdc-usmec-2024/postpartum-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hormonal contraception without breastfeeding" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"How long since delivery and<br/>are there other clot risks?"}
    assess -->|"Under 21 days"| choice1["Implant, POP 1<br/>DMPA 2<br/>CHC 4"]
    assess -->|"21–42 days with additional<br/>risks"| choice2["Implant, POP 1<br/>DMPA 2<br/>CHC 3"]
    assess -->|"21–42 days without additional<br/>risks"| choice3["Implant, DMPA, POP 1<br/>CHC 2"]
    assess -->|"Over 42 days"| choice4["All four non-IUD methods 1"]
```

Clot risks include age 35 or older, BMI of 30 kg/m² or more, prior venous thrombosis, thrombophilia, immobility, transfusion at delivery, peripartum cardiomyopathy, cesarean birth, postpartum hemorrhage, preeclampsia and smoking. These may raise a CHC classification of 3 to 4. Review the complete CDC list.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
