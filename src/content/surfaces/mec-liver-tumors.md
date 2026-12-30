---
title: "Contraception with liver tumors"
license: cdc-public-domain
diagram:
  summary: "Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Focal nodular hyperplasia"}, {"name": "Hepatocellular adenoma"}, {"name": "Hepatocellular carcinoma"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Gastroenterology"]
  systems: ["Reproductive system", "Digestive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/liver-tumors-1", "cdc-usmec-2024/liver-tumors-2", "cdc-usmec-2024/liver-tumors-3"]
    choice1: ["cdc-usmec-2024/liver-tumors-1"]
    choice2: ["cdc-usmec-2024/liver-tumors-2"]
    choice3: ["cdc-usmec-2024/liver-tumors-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with liver tumors" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which type of liver lesion?"}
    assess -->|"Focal nodular hyperplasia"| choice1["Copper IUD 1<br/>All five hormonal methods 2"]
    assess -->|"Hepatocellular adenoma"| choice2["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
    assess -->|"Hepatocellular carcinoma"| choice3["Copper IUD 1<br/>LNG-IUD, Implant, DMPA, POP 3<br/>CHC 4"]
```

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
