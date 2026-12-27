---
title: 'Warts'
license: cc-by-4.0
diagram:
  summary: 'What helps in each place.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Warts' }, { name: 'Genital warts' }]
  specialties: [Dermatology, General practice]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [warts-china-2022/see]
    w: [warts-china-2022/com, warts-china-2022/flat, warts-china-2022/plan, warts-china-2022/gen]
    com: [warts-china-2022/com]
    fl: [warts-china-2022/flat]
    pl: [warts-china-2022/plan]
    pr: [warts-china-2022/preg]
    ge: [warts-china-2022/gen]
    tca: [warts-china-2022/preg]
    cure: [warts-china-2022/cure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Warts' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Wart: look; biopsy<br/>if unsure"] --> w{"Where?"}
  w -->|hands| com["Freezing or salicylic acid;<br/>injection if stubborn"]
  w -->|flat, face| fl["Photodynamic<br/>therapy"]
  w -->|sole| pl["Local heat, freezing or<br/>salicylic acid"]
  w -->|genital| pr{"Pregnant?"}
  pr -->|no| ge["Imiquimod with laser<br/>or freezing"]
  pr -->|yes| tca["Trichloroacetic acid"]
  com --> cure["Cured after 6 months<br/>without return"]
  fl --> cure
  pl --> cure
  ge --> cure
```

Point at a box to see the recommendation behind it.

Salicylic acid and simple freezing for hands and feet are general knowledge, not taken from the part that was read. Many warts go away without treatment.
