---
title: "First milk feeds after preterm birth or low birth weight"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Choosing the first feed when direct breastfeeding is difficult."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Low birth weight"}, {"name": "Infant nutrition"}]
  specialties: [Neonatology, Nutrition]
  systems: [Digestive system, Reproductive system]
  stages: [Prevention, Treatment]
  patients: [Newborns]
  boxes:
    stable: [who-preterm-2022/A.6]
    wait: [who-preterm-2022/A.6]
    first: [who-preterm-2022/A.6]
    breast: [who-preterm-2022/A.6]
    express: [who-preterm-2022/A.6]
    own: [who-preterm-2022/A.2, who-preterm-2022/A.6]
    milk: [who-preterm-2022/A.2, who-preterm-2022/A.6]
    donor: [who-preterm-2022/A.3, who-preterm-2022/A.6]
    bank: [who-preterm-2022/A.3, who-preterm-2022/A.6]
    alt: [who-preterm-2022/A.5, who-preterm-2022/A.6]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "First milk feeds after preterm birth or low birth weight" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: breast, label: Breast, latin: 'mamma', select: ['TA98FEMALE:A16.0.02.001'], view: front }
links:
  - { from: 'box:own', to: breast, type: shown-on-body }
---

```mermaid
flowchart TD
  stable{"Is the newborn clinically stable?"}
  stable -->|No| wait["Neonatal team decides when<br/>to start enteral feeding"]
  stable -->|Yes| first["Start as early as possible on day one"]
  first --> breast{"Able to breastfeed?"}
  breast -->|Yes| own["Offer the breast now<br/>and support colostrum feeding"]
  breast -->|No| express{"Mother’s milk available?"}
  express -->|Yes| milk["Give expressed milk as soon as available"]
  express -->|No| donor{"Safe donor milk available?"}
  donor -->|Yes| bank["Discuss banked human milk<br/>with the parents"]
  donor -->|No| alt["Discuss formula with the family<br/>to avoid delaying feeds"]
```

This pathway covers babies born before 37 weeks or weighing less than 2.5 kg at birth. Continue to support expression of maternal milk. See [milk fortification and formula choice](../preterm-milk-choice/).
