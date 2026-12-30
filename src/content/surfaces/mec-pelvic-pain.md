---
title: "Contraception with painful periods or benign pelvic disease"
license: cdc-public-domain
diagram:
  summary: "Assess whether a fibroid distorts the uterine cavity before considering an IUD."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Endometriosis"}, {"name": "Dysmenorrhea"}, {"name": "Ovarian cyst"}, {"name": "Uterine fibroids"}]
  specialties: ["Obstetrics and gynecology", "Family medicine"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/pelvic-pain-1", "cdc-usmec-2024/pelvic-pain-2", "cdc-usmec-2024/pelvic-pain-3"]
    choice1: ["cdc-usmec-2024/pelvic-pain-1"]
    choice2: ["cdc-usmec-2024/pelvic-pain-2"]
    choice3: ["cdc-usmec-2024/pelvic-pain-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with painful periods or benign pelvic disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which condition has been<br/>diagnosed?"}
    assess -->|"Endometriosis or severe period<br/>pain"| choice1["Copper IUD 2<br/>All five hormonal methods 1"]
    assess -->|"Benign ovarian tumor or cyst"| choice2["All six methods 1"]
    assess -->|"Uterine fibroids"| choice3["Both IUDs 2<br/>All four non-IUD methods 1"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
