---
title: "Energy and protein support in pregnancy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When local rates of undernutrition justify a programme of nutrition education and balanced supplements."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Maternal undernutrition" }]
  specialties: ["Obstetrics", "Nutrition", "Public health"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    survey: [who-maternal-2025/nutrition-setting]
    common: [who-maternal-2025/nutrition-setting]
    review: [who-maternal-2025/nutrition-setting]
    teach: [who-maternal-2025/nutrition-education]
    product: [who-maternal-2025/nutrition-balanced, who-maternal-2025/nutrition-protein]
    quality: [who-maternal-2025/nutrition-balanced]
    monitor: [who-maternal-2025/nutrition-setting]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Energy and protein support in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:survey', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  survey["Review local data on underweight in pregnancy"]
  common{"High or very high prevalence?"}
  review["Review local rates<br/>periodically"]
  teach["Teach ways to<br/>increase daily<br/>energy and protein"]
  product["Offer balanced<br/>energy and protein<br/>supplements<br/>Avoid high-protein<br/>supplements"]
  quality["Check quality, storage and distribution"]
  monitor["Reassess local undernutrition rates"]
  survey --> common
  common -->|No| review
  common -->|Yes| teach
  common -->|Yes| product
  product --> quality
  teach --> monitor
  quality --> monitor
```

WHO considers an adult underweight prevalence of 20–39% high and 40% or more very high. One woman’s measurements cannot establish the need for a population programme.
