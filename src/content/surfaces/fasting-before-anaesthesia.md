---
title: 'Eating and drinking before anaesthesia'
license: cc-by-nc-4.0
diagram:
  summary: 'Six hours for food, two hours for clear drinks.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Preoperative care' }]
  specialties: [Anaesthesia, Surgery]
  systems: [Digestive system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: none
    fat: [fasting-2026/solid]
    food: [fasting-2026/solid, fasting-2026/milk]
    clear: [fasting-2026/clear]
    gum: [fasting-2026/gum]
    unsure: [fasting-2026/us]
    us: [fasting-2026/us]
    go: none
    post: [fasting-2026/post]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Eating and drinking before anaesthesia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:food', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Planned anaesthesia<br/>or sedation"] --> fat["Large, fatty meal: stop 8 hours<br/>or more before"]
  fat --> food["Other food, milk, tube feeds:<br/>stop 6 hours before"]
  food --> clear["Clear drinks: keep drinking<br/>until 2 hours before"]
  clear --> gum["Gum or lollipop is fine<br/>until transfer"]
  gum --> unsure{"Doubt whether the<br/>stomach is empty?"}
  unsure -->|yes| us["Stomach ultrasound<br/>can help"]
  unsure -->|no| go["Go ahead"]
  go --> post["Afterwards: drink and eat<br/>as soon as possible"]
```

Point at a box to see the recommendation behind it.

Clear drinks are water, tea, clear juice and coffee, also with a little milk (up to a fifth). Some hospitals allow clear drinks for longer. This guidance is for adults.
