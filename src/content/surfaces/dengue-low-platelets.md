---
title: 'Dengue with few platelets'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When not to transfuse.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dengue' }]
  specialties: [Infectious diseases, Haematology]
  systems: [Blood]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: [paho-arbo/c, paho-arbo/f]
    sh: [paho-arbo/e]
    cry: [paho-arbo/e, paho-arbo/h]
    warn: [paho-arbo/d]
    iv: [paho-arbo/d]
    bl: [paho-arbo/f]
    con: [paho-arbo/f]
    no: [paho-arbo/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dengue with few platelets' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Dengue with a low<br/>platelet count"] --> sh{"Shock?"}
  sh -->|yes| cry["Crystalloid fast;<br/>no steroids"]
  sh -->|no| warn{"Warning sign?"}
  warn -->|yes| iv["Fluid by vein"]
  warn -->|no| bl{"Bleeding, pregnant or<br/>high risk of bleeding?"}
  iv --> bl
  cry --> bl
  bl -->|yes| con["Consider<br/>transfusion"]
  bl -->|no| no["No platelets or plasma,<br/>whatever the count"]
```

Point at a box to see the recommendation behind it.

A low count alone is no reason for a transfusion. For people on blood thinners see [dengue and blood thinners](../dengue-blood-thinners/).
