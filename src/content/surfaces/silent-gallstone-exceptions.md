---
title: "When silent gallstones warrant surgical review"
license: cc-by-4.0
diagram:
  summary: "Recognise exceptions to observation for asymptomatic gallstones in the Peruvian guideline."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Gallstones"}]
  specialties: ["Gastroenterology", "Surgery"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-journal-1379/silent-gallstone-exceptions-1"]
    n1: ["ietsi-journal-1379/silent-gallstone-exceptions-2"]
    n2: ["ietsi-journal-1379/silent-gallstone-exceptions-3"]
    n3: ["ietsi-journal-1379/silent-gallstone-exceptions-4"]
    n4: ["ietsi-journal-1379/silent-gallstone-exceptions-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When silent gallstones warrant surgical review" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Incidental gallstones without<br/>biliary symptoms"]
    n1{"Concern for cancer, porcelain<br/>gallbladder, a polyp over 1 cm,<br/>a stone at least 3 cm or a<br/>common duct stone?"}
    n2{"Chronic haemolysis or planning<br/>or undergoing transplantation?"}
    n3["Discuss specialist assessment<br/>and whether laparoscopic<br/>cholecystectomy is appropriate"]
    n4["With otherwise normal<br/>gallbladder and biliary tract,<br/>explain observation and<br/>reassess if symptoms develop"]
    n0 --> n1
    n1 -->|"Yes"| n3
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

English adaptation of selected EsSalud recommendations in the [journal article by Guzmán Calderón et al. (2022)](https://doi.org/10.47892/rgp.2022.421.1379), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew the decisions. The licence applies to the journal version.
