---
title: "When can imaging precede treatment of traumatic pneumothorax?"
license: us-government-work
diagram:
  summary: "Separate immediate clinical intervention from confirmation with ultrasound or X-ray."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chest trauma" }, { name: "Traumatic pneumothorax" }]
  specialties: [Emergency medicine, Surgery]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-chest-trauma-2018/p5-suspect]
    danger: [jts-chest-trauma-2018/p5-suspect, jts-chest-trauma-2018/p8-tension]
    immediate: [jts-chest-trauma-2018/p8-tension, jts-chest-trauma-2018/p5-suspect]
    stable: [jts-chest-trauma-2018/p5-confirm]
    image: [jts-chest-trauma-2018/p5-confirm]
    urgent: [jts-chest-trauma-2018/p8-priority]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When can imaging precede treatment of traumatic pneumothorax?" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Possible pneumothorax<br/>after chest trauma"] --> danger{"Suspected tension or<br/>absent or markedly reduced<br/>breath sounds?"}
  danger -->|yes| immediate["Treat immediately<br/>Do not wait for imaging"]
  danger -->|no| stable{"Stable circulation and<br/>adequate oxygenation<br/>and ventilation?"}
  stable -->|yes| image["Consider ultrasound or chest<br/>X-ray before drainage"]
  stable -->|no| urgent["Prioritise emergency assessment<br/>and treatment of threats to life"]
```

Point at a box to see its supporting recommendation.

This assessment concerns trauma. The [spontaneous pneumothorax](../collapsed-lung/) pathway addresses a different presentation.
