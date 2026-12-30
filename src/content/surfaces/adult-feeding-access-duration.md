---
title: "Enteral access for a prolonged feeding requirement"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use expected duration and aspiration risk to plan access for an adult who needs tube feeding."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Malnutrition"}]
  specialties: ["Nutrition", "Internal medicine"]
  systems: ["Whole body"]
  stages: ["Treatment"]
  patients: ["Adults", "Older adults"]
  boxes:
    n0: ["ietsi-2182/adult-feeding-access-duration-1"]
    n1: ["ietsi-2182/adult-feeding-access-duration-2"]
    n2: ["ietsi-2182/adult-feeding-access-duration-3"]
    n3: ["ietsi-2182/adult-feeding-access-duration-4"]
    n4: ["ietsi-2182/adult-feeding-access-duration-5"]
    n5: ["ietsi-2182/adult-feeding-access-duration-6"]
    n6: ["ietsi-2182/adult-feeding-access-duration-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Enteral access for a prolonged feeding requirement" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Gastrointestinal tract<br/>functional and tube feeding<br/>indicated"]
    n1{"Is feeding expected to last<br/>more than 5 weeks?"}
    n2["Discuss longer-term access by<br/>gastrostomy or jejunostomy"]
    n3["Consider a nasal feeding tube"]
    n4{"Are reflux, gastroparesis,<br/>aspiration risk or another<br/>reason to bypass the stomach<br/>present?"}
    n5["Review post-pyloric access with<br/>the nutrition team"]
    n6["Consider gastric access<br/>appropriate to the expected<br/>duration"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2182) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
