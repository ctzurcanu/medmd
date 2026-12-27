---
title: "Tuberculosis: preventive treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Who receives it, how disease is ruled out first, and which course."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Latent tuberculosis }, { name: Tuberculosis }]
  specialties: [Infectious diseases, Pulmonology, Public health, Paediatrics]
  systems: [Respiratory system, Immune system]
  stages: [Prevention, Screening]
  patients: [Adults, Children, Adolescents]
  boxes:
    start: none
    hiv: [who-tpt-2024/1, who-tpt-2024/2-3]
    house: [who-tpt-2024/5, who-tpt-2024/6]
    five: [who-tpt-2024/5]
    older: [who-tpt-2024/6]
    risk: [who-tpt-2024/7, who-tpt-2024/8]
    no: [who-tpt-2024/7, who-tpt-2024/8]
    itest: [who-tpt-2024/7, who-tpt-2024/8]
    rule: [who-tpt-2024/10, who-tpt-2024/14]
    eval: [who-tpt-2024/10, who-tpt-2024/14]
    res: [who-tpt-2024/mdr]
    levo: [who-tpt-2024/mdr]
    short: [who-tpt-2024/regimens, who-tpt-2024/regimens-alt]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tuberculosis: preventive treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:rule', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person who may need preventive treatment"]
  hiv{"HIV?"}
  house{"Lives with a person with pulmonary tuberculosis?"}
  five{"Under 5?"}
  older["5 or older: may receive it"]
  risk{"Anti-TNF, dialysis, transplant, silicosis, or another listed group?"}
  no(["Not needed"])
  itest{"Test for infection positive?"}
  rule{"Cough, fever, weight loss, night sweats, or abnormal radiograph?"}
  eval(["Evaluate for tuberculosis disease"])
  res{"Source resistant to rifampicin?"}
  levo(["Levofloxacin daily for 6 months"])
  short(["Weekly or daily for 3 months, isoniazid for 6 or 9, or an alternative"])
  start --> hiv
  hiv -->|"yes"| rule
  hiv -->|"no"| house
  house -->|"yes"| five
  five -->|"yes"| rule
  five -->|"no"| older
  older --> rule
  house -->|"no"| risk
  risk -->|"no"| no
  risk -->|"yes"| itest
  itest -->|"no"| no
  itest -->|"yes"| rule
  rule -->|"yes"| eval
  rule -->|"no"| res
  res -->|"yes"| levo
  res -->|"no"| short
```
