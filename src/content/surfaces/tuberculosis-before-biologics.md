---
title: 'Tuberculosis check before immune medicines'
license: cc-by-4.0
diagram:
  summary: 'Before anti-TNF and similar treatment.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Latent tuberculosis' }]
  specialties: [Infectious diseases, Rheumatology, Dermatology]
  systems: [Respiratory system, Immune system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [bra-tb-bio-2026/pred]
    test: [bra-tb-bio-2026/three]
    sick: none
    act: none
    pos: [bra-tb-bio-2026/three, bra-tb-bio-2026/ind]
    prev: [bra-tb-bio-2026/tr]
    drug: [bra-tb-bio-2026/il]
    go: [bra-tb-bio-2026/il]
    yr: [bra-tb-bio-2026/year]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tuberculosis check before immune medicines' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Biologic or long steroid treatment<br/>planned"] --> test["Skin or blood test, chest X-ray,<br/>any contact?"]
  test --> sick{"Cough, fever, weight loss<br/>or abnormal X-ray?"}
  sick -->|yes| act["Exclude active<br/>tuberculosis first"]
  sick -->|no| pos{"Test positive, old scars<br/>or recent contact?"}
  pos -->|yes| prev["Preventive treatment, such as<br/>isoniazid with rifapentine"]
  pos -->|no| go["Begin; IL-17 or IL-23 blocker<br/>has a lower risk"]
  prev --> drug["Biologic after about<br/>a month"]
  go --> yr["Repeat every year<br/>for 3 years"]
```

Point at a box to see the recommendation behind it.

Waiting about a month and the signs of active tuberculosis are general knowledge.
