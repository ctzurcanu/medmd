---
title: "Magnesium for fetal neuroprotection before preterm birth"
license: cc-by-4.0
diagram:
  summary: "Distinguish gestational age groups when preterm labour is established or birth is planned within 24 hours."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm labour"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["ietsi-journal-627/preterm-magnesium-neuroprotection-1"]
    n1: ["ietsi-journal-627/preterm-magnesium-neuroprotection-2"]
    n2: ["ietsi-journal-627/preterm-magnesium-neuroprotection-3"]
    n3: ["ietsi-journal-627/preterm-magnesium-neuroprotection-4"]
    n4: ["ietsi-journal-627/preterm-magnesium-neuroprotection-5"]
    n5: ["ietsi-journal-627/preterm-magnesium-neuroprotection-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Magnesium for fetal neuroprotection before preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirm established preterm<br/>labour or planned preterm<br/>delivery within 24 hours"]
    n1{"What is the gestational age in<br/>completed weeks and days?"}
    n2["Offer intravenous magnesium<br/>sulfate for fetal<br/>neuroprotection if appropriate"]
    n3["Consider intravenous magnesium<br/>sulfate under the conditional<br/>recommendation"]
    n4["During therapy check reflexes,<br/>consciousness, pulse,<br/>respiration, blood pressure and<br/>urine output at least every 4<br/>hours and escalate immediately<br/>for toxicity"]
    n5["Use the gestation-specific<br/>obstetric protocol"]
    n0 --> n1
    n1 -->|"24 to 29 plus 6"| n2
    n1 -->|"30 to 33 plus 6"| n3
    n1 -->|"Outside these ranges"| n5
    n2 --> n4
    n3 --> n4
```

English adaptation of selected EsSalud recommendations in the [journal article by Yanque-Robles et al. (2019)](https://doi.org/10.35663/amp.2019.361.627), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew the decisions. The licence applies to the journal version.
