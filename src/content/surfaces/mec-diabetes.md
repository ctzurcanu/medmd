---
title: "Contraception with diabetes or thyroid disease"
license: cdc-public-domain
diagram:
  summary: "Duration and complications can change eligibility regardless of insulin use."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Diabetes mellitus"}, {"name": "Thyroid disease"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Endocrinology"]
  systems: ["Reproductive system", "Endocrine system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/diabetes-1", "cdc-usmec-2024/diabetes-2", "cdc-usmec-2024/diabetes-3"]
    choice1: ["cdc-usmec-2024/diabetes-1"]
    choice2: ["cdc-usmec-2024/diabetes-2"]
    choice3: ["cdc-usmec-2024/diabetes-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with diabetes or thyroid disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which endocrine condition<br/>applies?"}
    assess -->|"Past gestational diabetes,<br/>simple goiter, overactive or<br/>underactive thyroid"| choice1["All six methods 1"]
    assess -->|"Diabetes without vascular<br/>disease for 20 years or less"| choice2["Copper IUD 1<br/>All five hormonal methods 2"]
    assess -->|"Kidney, eye, nerve or vascular<br/>complications or diabetes over<br/>20 years"| choice3["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 3/4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
