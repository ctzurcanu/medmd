---
title: 'Cancer of unknown origin'
license: nci-text
diagram:
  summary: 'Finding the groups that can be treated well.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cancer of unknown primary' }]
  specialties: [Oncology]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-cup/a]
    one: [nci-cup/b]
    loc: [nci-cup/b]
    pat: [nci-cup/c, nci-cup/d, nci-cup/e]
    asif: [nci-cup/c, nci-cup/d, nci-cup/e]
    mol: [nci-cup/f]
    tar: [nci-cup/f]
    fit: [nci-cup/g]
    ch: [nci-cup/g]
    pal: [nci-cup/g]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of unknown origin' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Metastasis without a known origin:<br/>tissue tests, PET-CT, markers"] --> one{"Only one site?"}
  one -->|yes| loc["Surgery or<br/>radiation"]
  one -->|no| pat{"Pattern that points<br/>to an origin?"}
  pat -->|yes| asif["Treat as that cancer: breast,<br/>ovary, throat, germ cell"]
  pat -->|no| mol{"Gene change or many<br/>mutations?"}
  mol -->|yes| tar["Targeted or<br/>immunotherapy"]
  mol -->|no| fit{"Fit enough?"}
  fit -->|yes| ch["Platinum-based<br/>chemotherapy, trial"]
  fit -->|no| pal["Palliative care"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Patterns: squamous cells in the neck, adenocarcinoma in the armpit or belly lining, dense bone spots, or high AFP or hCG.
