---
title: 'Dialysis catheter: fever'
license: cc-by-4.0
diagram:
  summary: 'Save it, change it or take it out.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Catheter-related bloodstream infection' }]
  specialties: [Nephrology, Infectious diseases, Vascular surgery]
  systems: [Urinary system, Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    cult: [sbacv-dialcath-2023/treat]
    sick: [sbacv-dialcath-2023/rem]
    out: [sbacv-dialcath-2023/rem]
    germ: [sbacv-dialcath-2023/rem]
    lock: [sbacv-dialcath-2023/treat, sbacv-dialcath-2023/exch]
    clr: none
    fin: none
    new: [sbacv-dialcath-2023/us, sbacv-dialcath-2023/size]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dialysis catheter: fever' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever or chills on dialysis<br/>with a catheter"] --> cult["Blood cultures, then antibiotic<br/>at once"]
  cult --> sick{"Shock, or pus<br/>in the tunnel?"}
  sick -->|yes| out["Remove<br/>the catheter"]
  sick -->|no| germ{"S. aureus, Pseudomonas,<br/>Candida or resistant?"}
  germ -->|yes| out
  germ -->|no| lock["Antibiotic also in the catheter, or<br/>exchange after 48–72 hours"]
  lock --> clr{"Fever gone,<br/>cultures clean?"}
  clr -->|no| out
  clr -->|yes| fin["Finish<br/>treatment"]
  out --> new["New one with ultrasound;<br/>plan a fistula"]
```

Point at a box to see the recommendation behind it.

Shock, pus and cultures before antibiotics are general knowledge.
