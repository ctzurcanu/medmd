---
title: "Skin lesions after kala-azar"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When to suspect post-kala-azar dermal leishmaniasis and how to interpret an antibody result."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Post-kala-azar dermal leishmaniasis" }]
  specialties: ["Dermatology", "Infectious diseases"]
  systems: ["Skin"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Children"]
  boxes:
    lesions: [who-skin-ntd-2026/pkdl]
    nerves: [who-skin-ntd-2026/pkdl]
    leprosy: [who-skin-ntd-2026/pkdl]
    rapid: [who-skin-ntd-2026/rk39]
    history: [who-skin-ntd-2026/rk39]
    confirm: [who-skin-ntd-2026/confirmation]
    expert: [who-skin-ntd-2026/confirmation]
    other: [who-skin-ntd-2026/rk39, who-skin-ntd-2026/confirmation]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Skin lesions after kala-azar" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:lesions', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  lesions["Symmetrical patches, papules or nodules after relevant exposure"]
  nerves{"Sensory loss or thickened nerves?"}
  leprosy["Assess for leprosy"]
  rapid{"Positive rK39 test?"}
  history{"Prior visceral disease or strong suspicion?"}
  confirm["Request confirmatory assessment of a skin lesion"]
  expert["Seek expert assessment if inconclusive"]
  other["Consider other causes"]
  lesions --> nerves
  nerves -->|Yes| leprosy
  nerves -->|No| rapid
  rapid -->|Yes| confirm
  rapid -->|No| history
  history -->|Yes| confirm
  history -->|No| other
  confirm --> expert
```

Consider this diagnosis after visceral leishmaniasis or residence or travel in an endemic area. A positive rK39 antibody test may reflect earlier disease. It cannot confirm the cause of the skin lesions.
