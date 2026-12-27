---
title: 'Pain after surgery'
license: za-ndoh
diagram:
  summary: 'Combine medicines of different kinds.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Postoperative pain' }]
  specialties: [Anaesthesia, Surgery]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-ana/p3]
    rec: [za-ana/p3]
    m: [za-ana/p3]
    nsaid: [za-ana/p4]
    noi: [za-ana/p1, za-ana/p4]
    ibu: [za-ana/p1]
    lev: [za-ana/p1, za-ana/p2]
    mild: [za-ana/p1]
    sev: [za-ana/p2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pain after surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pain after<br/>surgery"] --> rec{"Still in the<br/>recovery room?"}
  rec -->|yes| m["Morphine in small steps<br/>by vein, watch breathing"]
  rec -->|no| nsaid{"Poor kidneys, dry, bleeding,<br/>or asthma?"}
  m --> nsaid
  nsaid -->|yes| noi["Paracetamol, no<br/>ibuprofen"]
  nsaid -->|no| ibu["Paracetamol and<br/>ibuprofen"]
  noi --> lev{"How strong?"}
  ibu --> lev
  lev -->|mild| mild["Add tramadol<br/>if needed"]
  lev -->|moderate or severe| sev["Add morphine, by<br/>injection or pump"]
```

Point at a box to see the recommendation behind it.

Older and frail people need smaller doses, further apart.
