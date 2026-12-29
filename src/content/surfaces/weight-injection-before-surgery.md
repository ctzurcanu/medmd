---
title: 'Weight or sugar medicine before surgery'
license: cc-by-4.0
diagram:
  summary: 'Two groups of medicines the anaesthetist must know.'
  topic: Emergencies and surgery
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Preoperative period' }, { name: 'Glucagon-like peptide-1 receptor agonists' }, { name: 'Sodium-glucose transporter 2 inhibitors' }]
  specialties: [Anaesthesia, Surgery, Endocrinology]
  systems: [Endocrine system, Digestive system]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    inj: [aoa-glp1-2025/why]
    glp_: [aoa-glp1-2025/glp]
    det: [aoa-glp1-2025/why]
    sym_: [aoa-glp1-2025/sym]
    tell: [aoa-glp1-2025/echo]
    flo: [aoa-glp1-2025/hf]
    stop_: [aoa-glp1-2025/sglt]
    diet_: [aoa-glp1-2025/diet]
    fast_: [aoa-glp1-2025/fast]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Weight or sugar medicine before surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  inj{"Injection or tablet for weight<br/>or diabetes? Bought online?"} -->|"semaglutide, tirzepatide, liraglutide"| glp_["Keep taking it"]
  inj -->|none| flo
  glp_ --> det["Which dose, since when,<br/>last increase, last dose?"]
  det --> sym_["Nausea, fullness, reflux? None<br/>does not mean an empty stomach"]
  sym_ --> tell["Tell the anaesthetist: ultrasound of<br/>the stomach, or a nerve block"]
  tell --> flo{"Name ends in -gliflozin? For diabetes,<br/>heart or kidneys"}
  flo -->|yes| stop_["Leave out the day before<br/>and the day itself"]
  flo -->|no| fast_["Usual fasting rules;<br/>no longer than needed"]
  stop_ --> diet_["On a slimming diet before surgery?<br/>Stop when the diet starts"]
  diet_ --> fast_
  click inj "/diagrams/illnesses-before-surgery"
```

Point at a box to see the recommendation behind it.

For the United Kingdom; other countries give other advice on GLP-1 medicines. The medicine names are examples from general knowledge.
