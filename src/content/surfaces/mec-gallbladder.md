---
title: "Contraception with gallbladder disease or cholestasis"
license: cdc-public-domain
diagram:
  summary: "Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Gallbladder disease"}, {"name": "Cholestasis"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Gastroenterology"]
  systems: ["Reproductive system", "Digestive system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/gallbladder-1", "cdc-usmec-2024/gallbladder-2", "cdc-usmec-2024/gallbladder-3"]
    choice1: ["cdc-usmec-2024/gallbladder-1"]
    choice2: ["cdc-usmec-2024/gallbladder-2"]
    choice3: ["cdc-usmec-2024/gallbladder-3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception with gallbladder disease or cholestasis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Symptoms, treatment or prior<br/>cholestasis?"}
    assess -->|"Asymptomatic gallbladder<br/>disease or after<br/>cholecystectomy"| choice1["Copper IUD 1<br/>All five hormonal methods 2"]
    assess -->|"Current symptoms, medical<br/>treatment or prior combined<br/>pill cholestasis"| choice2["Copper IUD 1<br/>LNG-IUD, Implant, DMPA, POP 2<br/>CHC 3"]
    assess -->|"Prior pregnancy-related<br/>cholestasis"| choice3["Both IUDs, Implant, DMPA, POP<br/>1<br/>CHC 2"]
```

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
