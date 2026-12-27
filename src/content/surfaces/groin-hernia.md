---
title: 'Groin hernia'
license: cc-by-4.0
diagram:
  summary: 'Wait, or repair with mesh.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Inguinal hernia' }]
  specialties: [Surgery, General practice]
  systems: [Digestive system, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    str: none
    em: none
    sy: [herniasurge-2023/wait]
    w: [herniasurge-2023/wait]
    mesh: [herniasurge-2023/mesh]
    sho: [herniasurge-2023/sho]
    exp: [herniasurge-2023/lap]
    key: [herniasurge-2023/lap, herniasurge-2023/abx]
    open: [herniasurge-2023/mesh, herniasurge-2023/abx]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Groin hernia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lump in the groin"] --> str{"Hard, painful, cannot be<br/>pushed back, vomiting?"}
  str -->|yes| em["Emergency surgery"]
  str -->|no| sy{"Man with few<br/>or no symptoms?"}
  sy -->|yes| w["Waiting is safe;<br/>come if it hurts"]
  sy -->|no| mesh{"Mesh accepted?"}
  mesh -->|no| sho["Shouldice repair"]
  mesh -->|yes| exp{"Experienced keyhole<br/>surgeon?"}
  exp -->|yes| key["Keyhole repair"]
  exp -->|no| open["Open repair with<br/>light mesh"]
```

Point at a box to see the recommendation behind it.

In women waiting is less safe, because femoral hernias strangle more often; that, and the emergency branch, are general knowledge. See [strangulated hernia](../strangulated-hernia/).
