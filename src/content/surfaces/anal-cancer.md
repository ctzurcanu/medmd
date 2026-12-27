---
title: 'Anal cancer'
license: nci-text
diagram:
  summary: 'Mostly treated without surgery.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Anal cancer' }]
  specialties: [Oncology, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-anal/b]
    spr: [nci-anal/d]
    iv: [nci-anal/d]
    small: [nci-anal/a, nci-anal/b]
    loc: [nci-anal/a, nci-anal/b]
    crt: [nci-anal/b]
    left: [nci-anal/c]
    sal: [nci-anal/c]
    ok: [nci-anal/b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Anal cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Anal cancer"] --> spr{"Distant<br/>spread?"}
  spr -->|yes| iv["Chemotherapy,<br/>relief"]
  spr -->|no| small{"Small and away from<br/>the sphincter?"}
  small -->|yes| loc["Local removal"]
  small -->|no| crt["Radiation with<br/>chemotherapy"]
  crt --> left{"Cancer left or<br/>back again?"}
  left -->|yes| sal["Removal of anus<br/>and rectum"]
  left -->|no| ok["Regular<br/>check-ups"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
