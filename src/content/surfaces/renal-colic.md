---
title: 'Renal colic'
license: cc-by-4.0
diagram:
  summary: 'Pain relief, imaging and helping the stone pass.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Kidney stones' }, { name: 'Renal colic' }]
  specialties: [Emergency medicine, Urology, General practice]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    pain: [sbn-stones-2025/nsaid, sbn-stones-2025/noiv, sbn-stones-2025/lab]
    urg: [sbn-stones-2025/img]
    now: [sbn-stones-2025/img]
    soon: [sbn-stones-2025/img]
    big: [sbn-stones-2025/pass]
    small: [sbn-stones-2025/pass]
    alpha: [sbn-stones-2025/met]
    uro: none
    next: [sbn-stones-2025/eval]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Renal colic' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ureters, label: Ureters, latin: 'ureteres', select: ['TA98URETER:A08.2.01.001'], view: front, around: [skeletal, urinary] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: ureters, type: shown-on-body }
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden flank pain,<br/>suspected stone"] --> pain["NSAID; blood and urine tests;<br/>no extra fluids to push<br/>the stone out"]
  pain --> urg{"Fever, single kidney or<br/>uncertain diagnosis?"}
  urg -->|yes| now["Low-dose CT<br/>at once"]
  urg -->|no| soon["Confirm the stone<br/>by imaging"]
  now --> big{"Size and place?"}
  soon --> big
  big -->|below 5 mm| small["Most pass<br/>by themselves"]
  big -->|5 to 10 mm, low ureter| alpha["Alpha-blocker<br/>may help"]
  big -->|larger, infected or blocked| uro["Urology"]
  small --> next["Afterwards: consider<br/>metabolic evaluation"]
  alpha --> next
```

Point at a box to see the recommendation behind it.

Fever with a blocked ureter is an emergency. What to do afterwards is in [preventing kidney stones](../kidney-stone-prevention/).
