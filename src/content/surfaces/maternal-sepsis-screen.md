---
title: "Persistent concern after obstetric sepsis screening"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use the Peruvian obstetric criteria as a screen and pursue ongoing concern even with a low score."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Maternal sepsis"}]
  specialties: ["Obstetrics", "Emergency medicine"]
  systems: ["Whole body"]
  stages: ["Screening", "Diagnosis"]
  patients: ["Pregnant women", "Postpartum women"]
  boxes:
    n0: ["ietsi-5769/maternal-sepsis-screen-1"]
    n1: ["ietsi-5769/maternal-sepsis-screen-2"]
    n2: ["ietsi-5769/maternal-sepsis-screen-3"]
    n3: ["ietsi-5769/maternal-sepsis-screen-4"]
    n4: ["ietsi-5769/maternal-sepsis-screen-5"]
    n5: ["ietsi-5769/maternal-sepsis-screen-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent concern after obstetric sepsis screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected sepsis in pregnancy,<br/>labour or the postpartum period<br/>requires urgent clinical<br/>assessment"]
    n1["Count respiratory rate at least<br/>24 per minute, Glasgow score<br/>below 15 and systolic pressure<br/>at most 90 mmHg"]
    n2{"Two or more findings?"}
    n3{"Does clinical suspicion persist<br/>despite the negative screen?"}
    n4["Urgently assess organ<br/>dysfunction with clinical and<br/>laboratory findings and<br/>initiate indicated sepsis care<br/>without delay"]
    n5["Review clinical status and<br/>alternative diagnoses before<br/>deciding disposition"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5769) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
