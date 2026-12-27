---
title: 'Living with coeliac disease'
license: cc-by-nc-3.0
diagram:
  summary: 'Diet, yearly checks and symptoms that do not go away.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Coeliac disease' }]
  specialties: [Gastroenterology, Dietetics]
  systems: [Digestive system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [bsg-coeliac-2014/gfd]
    care: [bsg-coeliac-2014/vac, bsg-coeliac-2014/diet, bsg-coeliac-2014/bone]
    sym: none
    year: [bsg-coeliac-2014/diet]
    dt: [bsg-coeliac-2014/per]
    bx: [bsg-coeliac-2014/per]
    rcd: [bsg-coeliac-2014/rcd]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Living with coeliac disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Strict gluten-free diet"] --> care["Pneumococcal vaccine, dietitian,<br/>calcium, bone scan if at risk"]
  care --> sym{"Symptoms<br/>gone?"}
  sym -->|yes| year["Yearly blood tests"]
  sym -->|no| dt["Dietitian checks for<br/>hidden gluten"]
  dt -->|diet is strict| bx["Repeat biopsy"]
  bx -->|still damaged| rcd["Exclude lymphoma;<br/>tertiary centre"]
```

Point at a box to see the recommendation behind it.

From the 2014 guideline.
