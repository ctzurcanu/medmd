---
title: 'Testicular cancer'
license: nci-text
diagram:
  summary: 'Seminoma and nonseminoma, stage by stage.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Testicular cancer' }]
  specialties: [Oncology, Urology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Men]
  boxes:
    start: [nci-testicular/a]
    big: [nci-testicular/h]
    now: [nci-testicular/h]
    kind: [nci-testicular/b]
    s: [nci-testicular/c, nci-testicular/d, nci-testicular/e]
    n: [nci-testicular/f, nci-testicular/g, nci-testicular/e]
    s1: [nci-testicular/c]
    s2: [nci-testicular/d]
    n1: [nci-testicular/f]
    n2: [nci-testicular/g]
    s3: [nci-testicular/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Testicular cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump in the testicle:<br/>blood markers, scan"] --> big{"Life-threatening<br/>spread?"}
  big -->|yes| now["Chemotherapy<br/>first"]
  big -->|no| kind{"Testicle removed:<br/>what kind?"}
  kind -->|pure seminoma| s{"Stage?"}
  kind -->|other| n{"Stage?"}
  s -->|I| s1["Watch, or<br/>chemotherapy"]
  s -->|II| s2["Radiation or<br/>chemotherapy"]
  n -->|I| n1["Watch, node surgery<br/>or chemotherapy"]
  n -->|II| n2["Node surgery and/or<br/>chemotherapy"]
  s -->|III| s3["Combination chemotherapy,<br/>then what remains"]
  n -->|III| s3
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Offer to store sperm before treatment (general knowledge).
