---
title: "Tobacco in adults: treatment by WHO"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Brief advice for all, then support and medicine together, for smoked and smokeless tobacco."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Tobacco use disorder }, { name: Smoking cessation }]
  specialties: [General practice, Pulmonology, Public health]
  systems: [Respiratory system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [who-tobacco-2024/1, who-tobacco-2024/10]
    want: [who-tobacco-2024/2]
    later: [who-tobacco-2024/1]
    sup: [who-tobacco-2024/2, who-tobacco-2024/3, who-tobacco-2024/6]
    kind: [who-tobacco-2024/4, who-tobacco-2024/7]
    smoke: [who-tobacco-2024/4, who-tobacco-2024/8]
    less: [who-tobacco-2024/7, who-tobacco-2024/8]
    work: [who-tobacco-2024/5]
    keep: [who-tobacco-2024/8]
    comb: [who-tobacco-2024/5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tobacco in adults: treatment by WHO" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:smoke', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Every visit: ask, record, and advise for up to 3 minutes"]
  want{"Wants to stop?"}
  later(["Advise again next time"])
  sup["Counselling; text messages or apps may be added"]
  kind{"Smokes?"}
  smoke["Varenicline, nicotine replacement or bupropion; or cytisine"]
  less["Smokeless: varenicline or nicotine replacement"]
  work{"Enough?"}
  keep(["Finish medicine and support together"])
  comb(["Bupropion with nicotine replacement or varenicline"])
  start --> want
  want -->|"no"| later
  want -->|"yes"| sup
  sup --> kind
  kind -->|"yes"| smoke
  kind -->|"no"| less
  smoke --> work
  less --> keep
  work -->|"yes"| keep
  work -->|"no"| comb
```
