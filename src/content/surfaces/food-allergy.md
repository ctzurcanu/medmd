---
title: 'Living with a food allergy'
license: cc-by-4.0
diagram:
  summary: 'Avoidance, adrenaline, immunotherapy and omalizumab.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Food allergy' }]
  specialties: [Allergology, Paediatrics, Nutrition]
  systems: [Immune system]
  stages: [Treatment, Follow-up]
  patients: [Children, Adults]
  boxes:
    start: none
    base: [eaaci-food-allergy-2024/avoid, eaaci-food-allergy-2024/plan, eaaci-food-allergy-2024/diet]
    risk: [eaaci-food-allergy-2024/aai]
    aai: [eaaci-food-allergy-2024/aai, eaaci-food-allergy-2024/plan]
    which: none
    pn: [eaaci-food-allergy-2024/pn, eaaci-food-allergy-2024/pnalt]
    egg: [eaaci-food-allergy-2024/egg]
    oma: [eaaci-food-allergy-2024/oma]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Living with a food allergy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Confirmed IgE-mediated<br/>food allergy"] --> base["Avoid that food, keep tolerated foods;<br/>written plan, dietitian,<br/>support"]
  base --> risk{"Risk of<br/>anaphylaxis?"}
  risk -->|yes| aai["Adrenaline auto-injectors<br/>and training"]
  risk -->|no| which
  aai --> which{"More active treatment<br/>wanted?"}
  which -->|peanut, child| pn["Peanut<br/>immunotherapy"]
  which -->|egg or milk, above 4 years| egg["Oral immunotherapy<br/>may be offered"]
  which -->|selected people| oma["Omalizumab may<br/>be offered"]
```

Point at a box to see the recommendation behind it.

Immunotherapy can itself cause allergic reactions, so an experienced team monitors it closely.
