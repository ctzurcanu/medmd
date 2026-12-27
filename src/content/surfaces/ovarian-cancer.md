---
title: 'Ovarian cancer'
license: nci-text
diagram:
  summary: 'Surgery first or chemotherapy first, and what to do on return.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ovarian cancer' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [nci-ovary/a]
    early: [nci-ovary/a, nci-ovary/b]
    s1: [nci-ovary/a, nci-ovary/b]
    fit: [nci-ovary/c, nci-ovary/d]
    deb: [nci-ovary/c]
    neo: [nci-ovary/d]
    chem: [nci-ovary/c]
    ret: [nci-ovary/e]
    plat: [nci-ovary/e]
    oth: [nci-ovary/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ovarian cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ovarian cancer"] --> early{"Stage 1 or 2?"}
  early -->|yes| s1["Surgery; chemotherapy unless<br/>low-risk stage 1"]
  early -->|no| fit{"All visible cancer<br/>removable now?"}
  fit -->|yes| deb["Surgery"]
  fit -->|no| neo["Chemotherapy first,<br/>then surgery"]
  deb --> chem["Carboplatin and paclitaxel; bevacizumab<br/>or PARP inhibitor in some"]
  neo --> chem
  chem --> ret{"Comes back: over 6<br/>months after platinum?"}
  ret -->|yes| plat["Platinum again"]
  ret -->|no| oth["Other chemotherapy or<br/>targeted medicine"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Before the diagnosis see [mass on the ovary](../ovarian-mass/).
