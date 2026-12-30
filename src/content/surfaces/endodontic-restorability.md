---
title: "Restorability before root canal treatment"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify teeth requiring extraction assessment and plan pain relief for an eligible lower posterior tooth."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pulpal and periapical disease"}]
  specialties: ["Dentistry"]
  systems: ["Teeth"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-2180/endodontic-restorability-1"]
    n1: ["ietsi-2180/endodontic-restorability-2"]
    n2: ["ietsi-2180/endodontic-restorability-3"]
    n3: ["ietsi-2180/endodontic-restorability-4"]
    n4: ["ietsi-2180/endodontic-restorability-5"]
    n5: ["ietsi-2180/endodontic-restorability-6"]
    n6: ["ietsi-2180/endodontic-restorability-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Restorability before root canal treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with pulpal or periapical<br/>disease"]
    n1{"Extensive caries, grade two or<br/>three mobility, or a fractured<br/>root making the tooth<br/>unrestorable?"}
    n2["Assess for extraction with the<br/>dental team"]
    n3["Proceed with non-surgical<br/>endodontic planning"]
    n4{"Lower posterior tooth with<br/>irreversible pulpitis?"}
    n5["Assess safe preoperative<br/>analgesia 40 to 45 minutes<br/>before the procedure"]
    n6["Confirm effective pulpal<br/>anaesthesia before treatment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2180) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
