---
title: 'Urine that flows back to the kidneys'
license: cc-by-4.0
diagram:
  summary: 'Reflux in children: antibiotic, waiting or surgery?'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vesicoureteral reflux' }]
  specialties: [Urology, Paediatrics]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [jspu-vur-2020/who]
    test: [jspu-vur-2020/who, jspu-vur-2020/scar]
    bbd: [jspu-vur-2020/bbd]
    first: [jspu-vur-2020/bbd]
    age: [jspu-vur-2020/cap]
    cap1: [jspu-vur-2020/cap]
    gr: [jspu-vur-2020/cap, jspu-vur-2020/obs]
    fol: [jspu-vur-2020/obs]
    brk: [jspu-vur-2020/break]
    op: [jspu-vur-2020/break]
    out: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Urine that flows back to the kidneys' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ureters, label: Ureters, latin: 'ureteres', select: ['TA98URETER:A08.2.01.001'], view: front, around: [skeletal, urinary] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: ureters, type: shown-on-body }
  - { from: 'box:test', to: kidneys, type: shown-on-body }
  - { from: 'box:bbd', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Second kidney infection with fever, or<br/>a wide kidney on ultrasound"] --> test["Bladder X-ray shows reflux;<br/>DMSA scan for scars"]
  test --> bbd{"Constipated or trouble<br/>with the bladder?"}
  bbd -->|yes| first["Treat<br/>that first"]
  bbd -->|no| age{"Still in<br/>nappies?"}
  first --> gr{"Grade III–V,<br/>or scars?"}
  age -->|yes| cap1["Low-dose antibiotic<br/>every evening"]
  age -->|no| gr
  gr -->|yes| cap1
  gr -->|no| fol["Only follow; test urine<br/>with every fever"]
  cap1 --> brk{"Infection<br/>anyway?"}
  brk -->|yes| op["Surgery or injection<br/>at the ureter"]
  brk -->|no| out["Often disappears<br/>with age"]
```

Point at a box to see the recommendation behind it.

Urine test with every fever is general knowledge. For the infection see [urine infection in children](../urine-infection-children/).
