---
title: 'Deep tooth decay'
license: cc-by-4.0
diagram:
  summary: 'Saving the living tooth.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dental caries' }]
  specialties: [Dentistry]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    vit: none
    dead: none
    irr: [efcd-deep-2026/irr]
    pulp: [efcd-deep-2026/irr, efcd-deep-2026/mat]
    depth: [efcd-deep-2026/sel]
    sel: [efcd-deep-2026/sel, efcd-deep-2026/liner]
    exp: [efcd-deep-2026/exp]
    cap: [efcd-deep-2026/exp, efcd-deep-2026/mat, efcd-deep-2026/prot]
    fill: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Deep tooth decay' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, latin: 'dentes', select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Deep hole in a permanent tooth:<br/>cold test, X-ray"] --> vit{"Is the<br/>tooth alive?"}
  vit -->|no| dead["Root canal treatment<br/>or removal"]
  vit -->|yes| irr{"Pain that stays,<br/>or by night?"}
  irr -->|yes| pulp["Remove the pulp of the crown,<br/>or root canal treatment"]
  irr -->|no| depth["Clean the edges; leave soft<br/>dentine over the nerve"]
  depth --> exp{"Nerve<br/>exposed?"}
  exp -->|yes| cap["Rubber dam; cover with calcium<br/>silicate cement"]
  exp -->|no| sel["No liner<br/>needed"]
  cap --> fill["Tight filling now;<br/>check after 6–12 months"]
  sel --> fill
  pulp --> fill
```

Point at a box to see the recommendation behind it.

Tests, the treatment of a dead tooth and the check are general knowledge. Swelling of the face, fever or trouble swallowing: the same day.
