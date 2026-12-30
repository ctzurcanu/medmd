---
title: "Contraception with hepatitis or cirrhosis"
license: cdc-public-domain
diagram:
  summary: "Assess liver function alongside hepatitis activity. Distinguish starting from continuing combined hormonal contraception."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Viral hepatitis"}, {"name": "Cirrhosis"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Gastroenterology"]
  systems: ["Reproductive system", "Digestive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/liver-1", "cdc-usmec-2024/liver-2", "cdc-usmec-2024/liver-3"]
    choice1: ["cdc-usmec-2024/liver-1"]
    choice2: ["cdc-usmec-2024/liver-2"]
    choice3: ["cdc-usmec-2024/liver-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with hepatitis or cirrhosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Liver inflammation and<br/>function?"}
    assess -->|"Acute viral hepatitis or flare"| choice1["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC start 3/4, continue 2"]
    assess -->|"Chronic hepatitis or<br/>compensated cirrhosis"| choice2["All six methods 1"]
    assess -->|"Decompensated cirrhosis"| choice3["Copper IUD 1<br/>LNG-IUD, Implant, POP 2<br/>DMPA 3<br/>CHC 4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
