---
title: 'Nausea and vomiting after surgery'
license: za-ndoh
diagram:
  summary: 'Count the risk points before the operation.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Postoperative nausea and vomiting' }]
  specialties: [Anaesthesia, Surgery]
  systems: [Digestive system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [za-ana/n1]
    dan: [za-ana/n3]
    sc: [za-ana/n1]
    prev: [za-ana/n2]
    no: [za-ana/n1]
    vom: [za-ana/n4]
    bp: [za-ana/n4]
    oth: [za-ana/n4]
    ok: [za-ana/n1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nausea and vomiting after surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Before surgery: woman, non-smoker,<br/>earlier vomiting, opioids after?"] --> dan{"Would vomiting be<br/>dangerous?"}
  dan -->|yes| prev["Dexamethasone or<br/>ondansetron at the start"]
  dan -->|no| sc{"3 or 4 points?"}
  sc -->|yes| prev
  sc -->|no| no["No medicine<br/>in advance"]
  prev --> vom{"Vomiting<br/>afterwards?"}
  no --> vom
  vom -->|yes| bp["Correct blood pressure<br/>and fluids"]
  bp --> oth["Medicine of<br/>another class"]
  vom -->|no| ok["Nothing more"]
```

Point at a box to see the recommendation behind it.

Dangerous: wired jaws, an open eye injury or surgery on the gullet. Two points are a medium risk, for which the part that was read gives no fixed rule.
