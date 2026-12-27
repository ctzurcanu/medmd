---
title: 'Low blood sugar in a child with diabetes'
license: cc-by-nc-4.0
diagram:
  summary: 'Glucose by mouth, glucagon, and looking for the cause.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypoglycaemia' }, { name: 'Type 1 diabetes' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    sev: [ispad-hypo-2022/sev]
    where: none
    glg: [ispad-hypo-2022/gluc]
    iv: [ispad-hypo-2022/iv]
    oral: [ispad-hypo-2022/oral]
    re: [ispad-hypo-2022/chk]
    carb: [ispad-hypo-2022/carb]
    after: [ispad-hypo-2022/edu, ispad-hypo-2022/why]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low blood sugar in a child with diabetes' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Glucose below 3.9 mmol/l<br/>(70 mg/dl) or symptoms"] --> sev{"Unconscious or<br/>unable to swallow?"}
  sev -->|yes| where{"In hospital?"}
  where -->|no| glg["Glucagon: 1 mg above 25 kg,<br/>0.5 mg below, or by nose"]
  where -->|yes| iv["10% dextrose 2 ml/kg<br/>by vein"]
  sev -->|no| oral["Glucose 0.3 g/kg by mouth"]
  oral --> re{"Normal after<br/>15 minutes?"}
  re -->|no| oral
  re -->|yes| carb["Add carbohydrate<br/>if needed"]
  carb --> after["Review the cause and<br/>glucagon at home"]
  glg --> after
  iv --> after
```

Point at a box to see the recommendation behind it.

With an automated insulin pump, 5 to 10 g of glucose is often enough. Frequent unexplained lows need a look for coeliac and Addison disease.
