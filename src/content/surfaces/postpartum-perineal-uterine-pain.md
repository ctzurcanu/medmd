---
title: "Perineal pain and uterine cramps after birth"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When worsening pain needs assessment and how the source of pain guides relief."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Postpartum perineal pain" }, { name: "Postpartum uterine cramps" }]
  specialties: ["Obstetrics", "General practice"]
  systems: ["Reproductive system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Postpartum women"]
  boxes:
    assess: [who-maternal-2025/pain-assessment]
    warning: [who-maternal-2025/pain-assessment]
    check: [who-maternal-2025/pain-assessment]
    type: [who-maternal-2025/postpartum-analgesia]
    cool: [who-maternal-2025/perineal-cooling]
    oral: [who-maternal-2025/perineal-oral, who-maternal-2025/postpartum-analgesia]
    cramps: [who-maternal-2025/uterine-cramps, who-maternal-2025/postpartum-analgesia]
    safety: [who-maternal-2025/postpartum-analgesia]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Perineal pain and uterine cramps after birth" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
      - { id: perineum, label: "Perineum", select: ["TAGROUP:A09.5.00.001"], view: inferior }
links:
  - { from: 'box:cool', to: perineum, type: shown-on-body }
  - { from: 'box:cramps', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  assess["After birth, ask<br/>about pain, healing<br/>and discharge"]
  warning{"Pain worse or<br/>other danger<br/>signs?"}
  check["Assess promptly for postpartum complications"]
  type{"Pain source?"}
  cool["Offer local cooling for acute perineal injury soon after birth"]
  oral["If oral relief is needed, choose paracetamol first when suitable"]
  cramps["If medicine is needed, consider an oral NSAID when suitable"]
  safety["Before giving medicine, check contraindications and breastfeeding safety"]
  assess --> warning
  warning -->|Yes| check
  warning -->|No| type
  type -->|Perineal pain| cool
  cool --> oral
  type -->|Uterine cramps| cramps
  oral --> safety
  cramps --> safety
```

NSAID means non-steroidal anti-inflammatory drug. Check for more than one source of pain. Tailor relief to pain severity, preferences and safety during breastfeeding. Use the lowest effective dose for the shortest time and avoid aspirin while breastfeeding.
