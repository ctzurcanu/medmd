---
title: "HIV medicines and methylergometrine for uterine atony"
license: us-government-work
diagram:
  summary: "Check interactions during emergency treatment of postpartum bleeding."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Postpartum haemorrhage"}, {"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases", "Pharmacy"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Treatment"]
  patients: ["Postpartum women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-uterotonic-interactions-1"]
    n1: ["nih-hiv-perinatal/hiv-uterotonic-interactions-2"]
    n2: ["nih-hiv-perinatal/hiv-uterotonic-interactions-3"]
    n3: ["nih-hiv-perinatal/hiv-uterotonic-interactions-4"]
    n4: ["nih-hiv-perinatal/hiv-uterotonic-interactions-5"]
    n5: ["nih-hiv-perinatal/hiv-uterotonic-interactions-6"]
    n6: ["nih-hiv-perinatal/hiv-uterotonic-interactions-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV medicines and methylergometrine for uterine atony" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Treat postpartum haemorrhage<br/>urgently using the obstetric<br/>protocol"]
    n1["If considering<br/>methylergometrine, check<br/>antiretroviral interactions and<br/>other contraindications"]
    n2{"Which CYP3A4 interaction<br/>applies?"}
    n3["With a protease inhibitor or<br/>cobicistat, use only if<br/>alternatives are unavailable<br/>and benefits outweigh risks"]
    n4["If unavoidable, use the lowest<br/>effective dose for the shortest<br/>time"]
    n5["With efavirenz, etravirine or<br/>nevirapine, reduced effect may<br/>require additional uterotonics"]
    n6["Follow usual obstetric<br/>precautions and monitor<br/>response"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Inhibitor"| n3
    n2 -->|"Inducer"| n5
    n2 -->|"Neither"| n6
    n3 --> n4
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
