---
title: 'Perforated peptic ulcer'
license: cc-by-4.0
diagram:
  summary: 'From the CT scan to the choice between laparoscopic, open and, rarely, no surgery.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Peptic ulcer perforation' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    ct: [wses-ulcer-2020/p-ct, wses-ulcer-2020/p-contrast]
    resus: [wses-ulcer-2020/p-resus, wses-ulcer-2020/p-ab]
    need: [wses-ulcer-2020/p-op, wses-ulcer-2020/p-nom]
    nom: [wses-ulcer-2020/p-nom]
    stable: [wses-ulcer-2020/p-lap, wses-ulcer-2020/p-open]
    lap: [wses-ulcer-2020/p-lap]
    open: [wses-ulcer-2020/p-open]
    size: [wses-ulcer-2020/p-small, wses-ulcer-2020/p-large]
    small: [wses-ulcer-2020/p-small]
    large: [wses-ulcer-2020/p-large]
    days: [wses-ulcer-2020/p-days]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Perforated peptic ulcer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
      - { id: duodenum, label: Duodenum, latin: 'duodenum', select: ['ZA:Duodenum'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:small', to: stomach, type: shown-on-body }
  - { from: 'box:large', to: stomach, type: shown-on-body }
  - { from: 'box:small', to: duodenum, type: shown-on-body }
  - { from: 'box:large', to: duodenum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>perforated ulcer"] --> ct["CT scan; with contrast<br/>if no free air is seen"]
  ct --> resus["Fluids, monitoring and<br/>broad antibiotics at once"]
  resus --> need{"Free air, leak<br/>or peritonitis?"}
  need -->|"no, contrast shows a seal"| nom["Extremely selected cases:<br/>no surgery"]
  need -->|yes| stable{"Stable?"}
  stable -->|yes| lap["Laparoscopic<br/>surgery"]
  stable -->|no| open["Open surgery"]
  lap --> size{"Size of the<br/>perforation"}
  open --> size
  size -->|under 2 cm| small["Primary repair"]
  size -->|2 cm or more| large["According to the<br/>place of the ulcer"]
  small --> days["Antibiotics for<br/>3 to 5 days"]
  large --> days
```

Point at a box to see the recommendation behind it.

**Resuscitation targets:** mean arterial pressure 65 mmHg or more, urine 0.5 ml/kg/h or more, normal lactate. Surgery is most urgent after the age of 70 and after a late presentation.
