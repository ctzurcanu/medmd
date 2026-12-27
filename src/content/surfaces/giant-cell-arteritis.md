---
title: 'Giant cell arteritis'
license: cc-by-4.0
diagram:
  summary: 'New headache in later life: save the sight.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Giant cell arteritis' }]
  specialties: [Rheumatology, Neurology]
  systems: [Cardiovascular system, Nervous system]
  stages: [Treatment]
  patients: [Older people]
  boxes:
    start: [ehf-gca-2020/sus]
    eye: [ehf-gca-2020/eye]
    iv: [ehf-gca-2020/iv]
    oral: [ehf-gca-2020/dose]
    bio: [ehf-gca-2020/bio]
    tap: [ehf-gca-2020/tap]
    rel: [ehf-gca-2020/toc]
    toc: [ehf-gca-2020/toc]
    stop: [ehf-gca-2020/tap]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Giant cell arteritis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:eye', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Over 50: new headache, sore scalp or<br/>jaw pain on chewing: ESR and CRP"] --> eye{"Any change<br/>in sight?"}
  eye -->|yes| iv["Methylprednisolone into a vein<br/>today, for 3 days"]
  eye -->|no| oral["Prednisolone 40–60 mg,<br/>today"]
  iv --> bio["Ultrasound or biopsy<br/>within days"]
  oral --> bio
  bio --> tap["15–20 mg after 2–3 months,<br/>5 mg after a year"]
  tap --> rel{"Returns, or steroid<br/>does harm?"}
  rel -->|yes| toc["Add<br/>tocilizumab"]
  rel -->|no| stop["Stop within<br/>1–2 years"]
```

Point at a box to see the recommendation behind it.

Do not wait for the biopsy to begin. The age of 50, scalp and jaw signs and blood tests are general knowledge. Protect the bones: see [steroids and bones](../steroids-and-bones/).
