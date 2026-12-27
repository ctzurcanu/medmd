---
title: "Meningitis: the first hour"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Lumbar puncture, imaging, and antibiotics that do not wait for either."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Meningitis, bacterial" }]
  specialties: [Emergency medicine, Infectious diseases, Neurology, Paediatrics]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [who-meningitis-2025/admit]
    blood: [who-meningitis-2025/blood]
    signs: [who-meningitis-2025/imaging]
    lp: [who-meningitis-2025/lp, who-meningitis-2025/csf]
    scan: [who-meningitis-2025/imaging, who-meningitis-2025/defer]
    abx: [who-meningitis-2025/hour, who-meningitis-2025/cef, who-meningitis-2025/defer]
    ster: [who-meningitis-2025/steroid]
    list: [who-meningitis-2025/listeria]
    ampi: [who-meningitis-2025/listeria]
    res: [who-meningitis-2025/vanco]
    vanco: [who-meningitis-2025/vanco]
    next: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Meningitis: the first hour" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: meninges, label: "Meninges", latin: "meninges", select: ["ZA:collection:Meninges"], view: side }
      - { id: lumbar-spine, label: "Lumbar vertebrae", latin: "vertebrae lumbales", select: ["ZA:collection:Lumbar vertebrae"], view: back }
links:
  - { from: 'box:start', to: meninges, type: shown-on-body }
  - { from: 'box:lp', to: lumbar-spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected acute meningitis: admit or transfer at once"]
  blood["Blood cultures"]
  signs{"Coma score under 10, focal signs, papilloedema, new seizures, or weak immunity?"}
  lp["Lumbar puncture: Gram stain, cells, protein, glucose, PCR, culture"]
  scan["Imaging first; without it, defer the puncture"]
  abx["Ceftriaxone or cefotaxime by vein, within one hour"]
  ster["Corticosteroid with the first dose, outside epidemics"]
  list{"Over 60, pregnant or weak immunity?"}
  ampi["Add ampicillin or amoxicillin"]
  res{"Resistant pneumococci common?"}
  vanco["Add vancomycin"]
  next(["After the first day"])
  start --> blood
  blood --> signs
  signs -->|"no"| lp
  signs -->|"yes"| scan
  lp --> abx
  scan -->|"do not wait"| abx
  abx --> ster
  ster --> list
  list -->|"yes"| ampi
  list -->|"no"| res
  ampi --> res
  res -->|"yes"| vanco
  res -->|"no"| next
  vanco --> next
  click next "/diagrams/meningitis-after-first-day"
```
