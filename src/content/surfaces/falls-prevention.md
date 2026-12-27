---
title: "Falls in older adults: prevention"
license: uspstf
diagram:
  summary: "Which older adults are offered exercise or a wider plan to prevent falls."
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Accidental falls }]
  specialties: [General practice, Geriatrics, Physiotherapy]
  systems: [Musculoskeletal system]
  stages: [Prevention]
  patients: [Older adults]
  boxes:
    start: none
    risk: [uspstf-falls-2024/risk]
    none: [uspstf-falls-2024/risk]
    exercise: [uspstf-falls-2024/exercise, uspstf-falls-2024/kind]
    often: [uspstf-falls-2024/kind]
    more: [uspstf-falls-2024/multi]
    multi: [uspstf-falls-2024/multi]
    stay: [uspstf-falls-2024/exercise]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Falls in older adults: prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: "Thigh bone", latin: "femur", select: ["TA98BODY:A02.5.04.001"], view: front }
      - { id: gluteus, label: "Gluteus maximus", latin: "m. gluteus maximus", select: ["ZA:Gluteus maximus muscle.l", "ZA:Gluteus maximus muscle.r"], view: back }
links:
  - { from: 'box:risk', to: femur, type: shown-on-body }
  - { from: 'box:exercise', to: gluteus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult of 65 or older living at home"]
  risk{"Fallen before, or problems with function or mobility?"}
  none(["Not at increased risk: outside this recommendation"])
  exercise["Exercise: gait, balance and functional training"]
  often["Commonly 2 to 3 sessions a week for 12 months"]
  more{"Would a wider assessment help this person?"}
  multi(["Offer a multifactorial plan"])
  stay(["Exercise alone"])
  start --> risk
  risk -->|"no"| none
  risk -->|"yes"| exercise
  exercise --> often
  often --> more
  more -->|"yes"| multi
  more -->|"no"| stay
```
