---
title: 'Treating fatty liver'
license: cc-by-nc-4.0
diagram:
  summary: 'Weight, alcohol, and medicines by stage.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fatty liver disease' }]
  specialties: [General practice, Hepatology, Gastroenterology]
  systems: [Digestive system, Endocrine system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [easl-masld-2024/wt, easl-masld-2024/co]
    alc: [easl-masld-2024/alc]
    med: [easl-masld-2024/glp]
    stage: none
    early: [easl-masld-2024/wt]
    fib: [easl-masld-2024/res]
    cirr: [easl-masld-2024/hcc, easl-masld-2024/alc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating fatty liver' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:fib', to: liver, type: shown-on-body }
  - { from: 'box:cirr', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lose weight: 5%, better<br/>7 to 10% or more;<br/>treat other risks"] --> alc["Discourage alcohol"]
  alc --> med["GLP-1 medicine if it is indicated for<br/>diabetes or obesity"]
  med --> stage{"Stage?"}
  stage -->|little fibrosis| early["Keep going<br/>and follow up"]
  stage -->|steatohepatitis, stage 2 or 3| fib["Consider resmetirom<br/>where approved"]
  stage -->|cirrhosis| cirr["No alcohol at all; liver<br/>cancer surveillance"]
```

Point at a box to see the recommendation behind it.

GLP-1 medicines are not recommended as a treatment for the liver itself in this guideline.
