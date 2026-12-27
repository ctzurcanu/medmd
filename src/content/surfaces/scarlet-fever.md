---
title: 'Scarlet fever'
license: ogl-3.0
diagram:
  summary: 'Recognise, treat, keep at home and report.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Scarlet fever' }, { name: 'Group A streptococcal infection' }]
  specialties: [Paediatrics, General practice, Infectious diseases]
  systems: [Skin, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [ukhsa-scarlet-2023/dx]
    sure: [ukhsa-scarlet-2023/swab]
    swab: [ukhsa-scarlet-2023/swab]
    al: [ukhsa-scarlet-2023/pen, ukhsa-scarlet-2023/all]
    pen: [ukhsa-scarlet-2023/pen]
    mac: [ukhsa-scarlet-2023/all]
    home: [ukhsa-scarlet-2023/exc]
    rep: [ukhsa-scarlet-2023/not, ukhsa-scarlet-2023/pro]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Scarlet fever' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:start', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever, sore throat and<br/>sandpaper-like rash"] --> sure{"Unsure, outbreak, or<br/>penicillin allergy?"}
  sure -->|yes| swab["Throat swab too"]
  sure -->|no| al{"Penicillin<br/>allergy?"}
  swab --> al
  al -->|no| pen["Penicillin V<br/>for 10 days"]
  al -->|yes| mac["Clarithromycin or<br/>azithromycin"]
  pen --> home["Stay home until 24 hours<br/>after antibiotics start"]
  mac --> home
  home --> rep["Notify; contacts are not<br/>routinely treated"]
```

Point at a box to see the recommendation behind it.

Notification is a rule in England, Wales and Northern Ireland; other countries have their own.
