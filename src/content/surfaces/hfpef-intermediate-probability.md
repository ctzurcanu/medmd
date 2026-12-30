---
title: "Clarifying an uncertain diagnosis of heart failure with preserved ejection fraction"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Interpret a chosen probability score after the initial clinical and cardiac evaluation."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Heart failure with preserved ejection fraction"}]
  specialties: ["Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5288/hfpef-intermediate-probability-1"]
    n1: ["ietsi-5288/hfpef-intermediate-probability-2"]
    n2: ["ietsi-5288/hfpef-intermediate-probability-3"]
    n3: ["ietsi-5288/hfpef-intermediate-probability-4"]
    n4: ["ietsi-5288/hfpef-intermediate-probability-5"]
    n5: ["ietsi-5288/hfpef-intermediate-probability-6"]
    n6: ["ietsi-5288/hfpef-intermediate-probability-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Clarifying an uncertain diagnosis of heart failure with preserved ejection fraction" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected heart failure with<br/>preserved ejection fraction and<br/>supportive findings"]
    n1{"Which probability score is<br/>used?"}
    n2{"What is the HFA-PEFF score?"}
    n3{"What is the H2FPEF score?"}
    n4["Investigate other explanations<br/>for the symptoms"]
    n5["Use diastolic stress testing or<br/>resting or exercise<br/>haemodynamics to resolve<br/>intermediate probability"]
    n6["High probability supports the<br/>diagnosis and clinical staging"]
    n0 --> n1
    n1 -->|"HFA-PEFF"| n2
    n1 -->|"H2FPEF"| n3
    n2 -->|"Zero or one"| n4
    n2 -->|"Two to four"| n5
    n2 -->|"Five or more"| n6
    n3 -->|"Zero or one"| n4
    n3 -->|"Two to five"| n5
    n3 -->|"Six or more"| n6
```

Adapted from [EsSalud, IETSI, Peru (2024)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5288) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
