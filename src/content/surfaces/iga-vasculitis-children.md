---
title: "Kidney and bowel complications of childhood IgA vasculitis"
license: za-ndoh
diagram:
  summary: "Check for complications at presentation and during follow-up, even if the first urine test is normal."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "IgA vasculitis" }, { name: "Henoch-Schönlein purpura" }]
  specialties: ["Paediatrics", "Rheumatology", "Nephrology"]
  systems: ["Urinary system", "Skin", "Digestive system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Children"]
  boxes:
    start: [za-paediatric-2026/iga-check]
    check: [za-paediatric-2026/iga-check]
    renal: [za-paediatric-2026/iga-renal]
    labs: [za-paediatric-2026/iga-renal]
    renalrisk: [za-paediatric-2026/iga-renal]
    bowel: [za-paediatric-2026/iga-bowel]
    refer: [za-paediatric-2026/iga-renal, za-paediatric-2026/iga-bowel]
    review: [za-paediatric-2026/iga-monitor]
    monthly: [za-paediatric-2026/iga-monitor]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Kidney and bowel complications of childhood IgA vasculitis" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
      - { id: kidneys, label: "Kidneys", select: ["ZA:Kidney.l","ZA:Kidney.r"], view: back }
      - { id: abdomen, label: "Abdomen", select: ["ZA:collection:Abdomen"], view: front }
links:
  - { from: 'box:start', to: skin, type: shown-on-body }
  - { from: 'box:renal', to: kidneys, type: shown-on-body }
  - { from: 'box:bowel', to: abdomen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with IgA vasculitis"]
  check["Check urine, blood pressure and gastrointestinal bleeding"]
  renal{"Signs of kidney involvement?"}
  labs["Check urea, creatinine, electrolytes and albumin"]
  renalrisk{"Persistent protein or microscopic blood in urine, hypertension or declining kidney function?"}
  bowel{"Persistent abdominal pain or other complication?"}
  refer["Refer for further assessment"]
  review["Review blood pressure and urine every 1 to 2 weeks for 2 months"]
  monthly["Then monthly for the next year"]
  start --> check
  check --> renal
  renal -->|Yes| labs
  labs --> renalrisk
  renalrisk -->|Yes| refer
  renalrisk -->|No| bowel
  renal -->|No| bowel
  bowel -->|Yes| refer
  bowel -->|No| review
  review --> monthly
```

South African paediatric hospital guidance. IgA vasculitis can cause palpable purpura over the legs and buttocks, large joint pain and colicky abdominal pain. The rash may appear later. Severe abdominal pain or intestinal bleeding can reflect a serious bowel complication.
