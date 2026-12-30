---
title: "Chronic skin lesions after soil or plant exposure"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which lesion patterns raise suspicion of mycetoma, chromoblastomycosis or sporotrichosis."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Mycetoma" }, { name: "Chromoblastomycosis" }, { name: "Sporotrichosis" }]
  specialties: ["Dermatology", "Infectious diseases"]
  systems: ["Skin"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Children"]
  boxes:
    start: [who-skin-ntd-2026/exposure]
    pattern: [who-skin-ntd-2026/exposure]
    sinuses: [who-skin-ntd-2026/mycetoma]
    wart: [who-skin-ntd-2026/chromo]
    line: [who-skin-ntd-2026/sporo]
    first: [who-skin-ntd-2026/mycetoma]
    second: [who-skin-ntd-2026/chromo]
    third: [who-skin-ntd-2026/sporo]
    review: [who-skin-ntd-2026/specialist]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chronic skin lesions after soil or plant exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
      - { id: feet, label: "Feet", select: ["ZA:collection:Left foot","ZA:collection:Right foot"], view: front }
links:
  - { from: 'box:start', to: skin, type: shown-on-body }
  - { from: 'box:wart', to: feet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ask about skin injuries involving soil or plants"]
  pattern{"Main pattern?"}
  sinuses["Firm painless swelling with draining tracts and grains"]
  wart["Very slow growth of a warty, crusted lesion"]
  line["Nodules in a line along a limb"]
  first["Consider mycetoma"]
  second["Consider chromoblastomycosis"]
  third["Consider sporotrichosis"]
  review["Refer atypical, uncertain or persistent cases"]
  start --> pattern
  pattern --> sinuses
  pattern --> wart
  pattern --> line
  sinuses --> first
  wart --> second
  line --> third
  first --> review
  second --> review
  third --> review
```

These patterns guide assessment in endemic areas. Atypical lesions or an uncertain diagnosis warrant referral. Mycetoma may have a bacterial or a fungal cause, which affects treatment.
