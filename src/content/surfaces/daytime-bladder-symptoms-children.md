---
title: "Daytime bladder symptoms in a child"
license: za-ndoh
diagram:
  summary: "Check for infection, constipation and incomplete emptying when a child develops urgency, leakage or a weak stream."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Bladder dysfunction" }, { name: "Daytime incontinence" }]
  specialties: ["Paediatrics", "Urology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    symptoms: [za-paediatric-2026/bladder-signs]
    history: [za-paediatric-2026/bladder-signs]
    check: [za-paediatric-2026/bladder-check]
    bowel: [za-paediatric-2026/bladder-check]
    manage: [za-paediatric-2026/bladder-check]
    school: [za-paediatric-2026/bladder-impact]
    refer: [za-paediatric-2026/bladder-refer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Daytime bladder symptoms in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: "Urinary bladder", select: ["ZA:Urinary bladder"], view: front }
links:
  - { from: 'box:symptoms', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  symptoms["Daytime urgency, leakage or difficulty voiding"]
  history["Ask about holding, straining and dribbling"]
  check["Screen for infection and assess residual urine"]
  bowel{"Constipation present?"}
  manage["Include bowel treatment"]
  school["Consider anxiety in school-aged children"]
  refer["Refer for assessment in all cases"]
  symptoms --> history
  history --> check
  check --> bowel
  bowel -->|Yes| manage
  manage --> school
  bowel -->|No| school
  school --> refer
```

South African paediatric hospital guidance. Bladder dysfunction may be functional, anatomical or neurological. A child who is wet during the day needs a different assessment from a child with isolated bedwetting. The South African hospital guide recommends referral for all children with bladder dysfunction.
