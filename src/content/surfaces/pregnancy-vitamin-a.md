---
title: "Vitamin A to prevent night blindness in pregnancy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which population survey findings support antenatal vitamin A supplementation."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Vitamin A deficiency" }, { name: "Night blindness" }]
  specialties: ["Obstetrics", "Nutrition", "Public health"]
  systems: ["Reproductive system", "Sense organs"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    diet: [who-maternal-2025/vitamin-a-prevent]
    survey: [who-maternal-2025/vitamin-a-survey]
    night: [who-maternal-2025/vitamin-a-survey]
    retinol: [who-maternal-2025/vitamin-a-survey]
    severe: [who-maternal-2025/vitamin-a-survey]
    offer: [who-maternal-2025/vitamin-a-prevent, who-maternal-2025/vitamin-a-safety]
    avoid: [who-maternal-2025/vitamin-a-prevent]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Vitamin A to prevent night blindness in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
      - { id: eyes, label: "Eyes", select: ["TAGROUP:A15.2.00.001"], view: front }
links:
  - { from: 'box:diet', to: uterus, type: shown-on-body }
  - { from: 'box:night', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  diet["Promote a balanced diet during pregnancy"]
  survey["Review local population survey results"]
  night["At least 5% report<br/>night blindness in<br/>the last pregnancy<br/>that ended in a<br/>live birth in the<br/>past 3–5 years"]
  retinol["At least 20% of pregnant women have serum retinol below 0.70 µmol/L"]
  severe{"Does either criterion apply?"}
  offer["Offer vitamin A<br/>to prevent<br/>night blindness"]
  avoid["No routine antenatal vitamin A programme"]
  diet --> survey
  survey --> night
  survey --> retinol
  night --> severe
  retinol --> severe
  severe -->|Yes| offer
  severe -->|Neither| avoid
```

Use population estimates. This chart covers prevention only. High doses in early pregnancy can harm the developing baby.
