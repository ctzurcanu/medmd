---
title: "Breast engorgement and mastitis prevention"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How feeding support can relieve engorgement and help prevent mastitis after birth."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Breast engorgement" }, { name: "Mastitis" }]
  specialties: ["Obstetrics", "General practice"]
  systems: ["Reproductive system"]
  stages: ["Prevention", "Treatment"]
  patients: ["Postpartum women"]
  boxes:
    feed: [who-maternal-2025/feeding-support]
    latch: [who-maternal-2025/feeding-support]
    goal: [who-maternal-2025/engorgement-support, who-maternal-2025/mastitis-support]
    relief: [who-maternal-2025/engorgement-support]
    prevent: [who-maternal-2025/mastitis-support]
    drugs: [who-maternal-2025/engorgement-drugs]
    antibiotics: [who-maternal-2025/mastitis-prevention]
    report: [who-maternal-2025/feeding-support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Breast engorgement and mastitis prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: breast, label: "Breast", select: ["TA98FEMALE:A16.0.02.001"], view: front }
      - { id: gland, label: "Mammary gland", select: ["TA98FEMALE:A16.0.02.006"], view: front }
links:
  - { from: 'box:feed', to: breast, type: shown-on-body }
  - { from: 'box:relief', to: gland, type: shown-on-body }
---

```mermaid
flowchart TD
  feed["Help the mother<br/>respond to her<br/>baby’s cues"]
  latch["Check the baby’s position and attachment"]
  goal{"Aim of care?"}
  relief["Help with milk<br/>expression<br/>Offer warm or cold<br/>compresses"]
  prevent["Teach hand<br/>expression<br/>Offer warm or cold<br/>compresses"]
  drugs["Avoid oxytocin or enzymes for engorgement"]
  antibiotics["Avoid routine oral or topical antibiotics for prevention"]
  report["Explain breast symptoms to report to the care team"]
  feed --> latch
  latch --> goal
  goal -->|Relieve engorgement| relief
  goal -->|Prevent mastitis| prevent
  relief --> drugs
  prevent --> antibiotics
  drugs --> report
  antibiotics --> report
```

This pathway covers breast engorgement and preventing mastitis. Suspected mastitis needs clinical assessment. The advice on antibiotics concerns prevention only.
