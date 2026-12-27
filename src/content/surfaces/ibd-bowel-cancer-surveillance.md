---
title: 'Colitis: checks for bowel cancer'
license: cc-by-nc-4.0
diagram:
  summary: 'When the first colonoscopy is due, and how often after it.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Inflammatory bowel disease' }, { name: 'Colorectal cancer' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    psc: [bsg-ibd-surveillance-2025/psc]
    now: [bsg-ibd-surveillance-2025/psc]
    y8: [bsg-ibd-surveillance-2025/first]
    risk: [bsg-ibd-surveillance-2025/int, bsg-ibd-surveillance-2025/calc]
    r0: [bsg-ibd-surveillance-2025/int]
    r1: [bsg-ibd-surveillance-2025/int]
    r2: [bsg-ibd-surveillance-2025/int]
    r3: [bsg-ibd-surveillance-2025/int]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Colitis: checks for bowel cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Colitis or Crohn's disease<br/>of the colon"] --> psc{"Primary sclerosing<br/>cholangitis?"}
  psc -->|yes| now["Colonoscopy at diagnosis"]
  psc -->|no| y8["Colonoscopy about 8 years<br/>after first symptoms"]
  now --> risk{"Risk?"}
  y8 --> risk
  risk -->|like everyone| r0["Reassess<br/>at 10 years"]
  risk -->|small| r1["Every 3 years"]
  risk -->|medium| r2["Every year"]
  risk -->|large| r3["Consider removing<br/>the colon"]
```

Point at a box to see the recommendation behind it.

The risk depends among other things on past inflammation, cholangitis and family history.
