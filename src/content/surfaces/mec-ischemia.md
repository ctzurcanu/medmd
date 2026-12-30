---
title: "Contraception after stroke or coronary ischemia"
license: cdc-public-domain
diagram:
  summary: "Compare initiation with continuation. The levonorgestrel IUD classifications differ between coronary ischemia and stroke."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Ischemic heart disease"}, {"name": "Stroke"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/ischemia-1", "cdc-usmec-2024/ischemia-2"]
    choice1: ["cdc-usmec-2024/ischemia-1"]
    choice2: ["cdc-usmec-2024/ischemia-2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraception after stroke or coronary ischemia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which arterial condition<br/>applies?"}
    assess -->|"Current or prior ischemic<br/>heart disease"| choice1["Copper IUD 1<br/>LNG-IUD, Implant, POP start 2,<br/>continue 3<br/>DMPA 3<br/>CHC 4"]
    assess -->|"History of stroke"| choice2["Copper IUD 1<br/>LNG-IUD 2<br/>Implant, POP start 2, continue<br/>3<br/>DMPA 3<br/>CHC 4"]
```

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
