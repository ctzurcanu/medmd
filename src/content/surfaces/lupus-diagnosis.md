---
title: 'Could it be lupus?'
license: cc-by-nc-4.0
diagram:
  summary: 'Which blood tests, in which order, and when to refer.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Systemic lupus erythematosus' }]
  specialties: [Rheumatology, General practice]
  systems: [Immune system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [bsr-sle-2026/ref]
    ana: [bsr-sle-2026/ana]
    neg: [bsr-sle-2026/ana]
    more: [bsr-sle-2026/ab]
    dx: [bsr-sle-2026/ref]
    all: [bsr-sle-2026/apl, bsr-sle-2026/uri, bsr-sle-2026/hcq]
    neg2: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Could it be lupus?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:all', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Features that suggest lupus:<br/>refer"] --> ana{"ANA positive?"}
  ana -->|no| neg["Lupus is unlikely"]
  ana -->|yes| more["Anti-dsDNA, ENA,<br/>C3 and C4"]
  more --> dx{"Lupus confirmed by an<br/>experienced clinician?"}
  dx -->|yes| all["Antiphospholipid antibodies, urine<br/>and blood pressure; start<br/>hydroxychloroquine"]
  dx -->|no| neg2["Look for other<br/>causes"]
```

Point at a box to see the recommendation behind it.

Classification criteria can guide but do not make the diagnosis. In children with a negative ANA but typical features, rare genetic forms are considered. Next: [treating lupus](../lupus-treatment/).
