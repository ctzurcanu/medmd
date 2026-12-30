---
title: "Bariatric surgery assessment in adolescence"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How BMI for age, complications and response to care affect referral for specialist review."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Adolescent obesity" }]
  specialties: ["Paediatrics", "Endocrinology", "Nutrition"]
  systems: ["Endocrine system", "Digestive system"]
  stages: ["Treatment"]
  patients: ["Adolescents"]
  boxes:
    age: [who-obesity-adolescents-2026/surgery-threshold]
    high: [who-obesity-adolescents-2026/surgery-threshold]
    other: [who-obesity-adolescents-2026/surgery-threshold]
    trial: [who-obesity-adolescents-2026/surgery-threshold, who-obesity-adolescents-2026/lifestyle-trial]
    outside: [who-obesity-adolescents-2026/surgery-threshold]
    refer: [who-obesity-adolescents-2026/surgery-setting]
    decide: [who-obesity-adolescents-2026/surgery-setting]
    follow: [who-obesity-adolescents-2026/surgery-setting]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bariatric surgery assessment in adolescence" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: "Stomach", select: ["ZA:Stomach"], view: front }
links:
  - { from: 'box:decide', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  age["Age 10–19 with severe obesity"]
  high{"BMI for age above +4 SD?"}
  other{"Above +3 SD with related complications?"}
  trial{"Inadequate response after at least six months of supervised care?"}
  outside["WHO criteria for considering surgery unmet"]
  refer["Specialist assessment of puberty, height, mental health and habits"]
  decide["Support an informed choice about surgery"]
  follow["Monitor adverse effects and arrange long-term follow-up"]
  age --> high
  high -->|Yes| trial
  high -->|No| other
  other -->|Yes| trial
  other -->|No| outside
  trial -->|No| outside
  trial -->|Yes| refer
  refer --> decide
  decide -->|If surgery chosen| follow
```

Use the WHO growth reference for body mass index (BMI) for age. SD means standard deviation above the median. Meeting these criteria opens a discussion with a specialist team. The adolescent needs support to make an informed decision.
