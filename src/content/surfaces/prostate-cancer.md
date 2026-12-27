---
title: 'Prostate cancer'
license: nci-text
diagram:
  summary: 'Watching or treating, by stage.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Prostate cancer' }]
  specialties: [Oncology, Urology]
  systems: [Reproductive system, Urinary system]
  stages: [Treatment]
  patients: [Men]
  boxes:
    start: [nci-prostate/a]
    st: [nci-prostate/a]
    sym: [nci-prostate/b]
    sur: [nci-prostate/c]
    gr: [nci-prostate/c]
    on: [nci-prostate/c]
    loc: [nci-prostate/d]
    th: [nci-prostate/e]
    iv: [nci-prostate/f]
    rec: [nci-prostate/g]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Prostate cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Prostate cancer:<br/>PSA, grade, imaging"] --> st{"Stage?"}
  st -->|I or II| sym{"Slow-growing, no symptoms,<br/>or other serious illness?"}
  sym -->|yes| sur["Active surveillance or<br/>watchful waiting"]
  sur --> gr{"Growing?"}
  gr -->|no| on["Go on<br/>watching"]
  gr -->|yes| loc["Surgery, radiation or<br/>radioactive seeds"]
  sym -->|no| loc
  st -->|III| th["Radiation with hormone<br/>treatment, or surgery"]
  st -->|IV| iv["Hormone treatment, with or<br/>without chemotherapy"]
  iv --> rec["Later: chemotherapy, radiation,<br/>PARP inhibitor with BRCA"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Surveillance is listed for stages III and IV too.
