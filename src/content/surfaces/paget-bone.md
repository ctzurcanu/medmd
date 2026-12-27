---
title: 'Paget disease of bone'
license: cc-by-4.0
diagram:
  summary: 'One infusion often lasts for years.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Paget disease of bone' }]
  specialties: [Rheumatology, Endocrinology]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Older people]
  boxes:
    start: none
    scan: [siommms-paget-2024/scan]
    clear: [siommms-paget-2024/bio]
    bio: [siommms-paget-2024/bio]
    sym: [siommms-paget-2024/sym, siommms-paget-2024/as]
    talk: [siommms-paget-2024/as]
    vit: none
    zol: [siommms-paget-2024/zol]
    chk: [siommms-paget-2024/ca]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Paget disease of bone' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Bone pain or bending, or high<br/>alkaline phosphatase"] --> scan["Bone scan, then X-ray<br/>of active places"]
  scan --> clear{"Clear<br/>picture?"}
  clear -->|no| bio["Biopsy"]
  clear -->|yes| sym{"Pain, or a place<br/>at risk?"}
  sym -->|no| talk["Discuss: treat or<br/>watch the blood test"]
  sym -->|yes| vit["Correct vitamin D<br/>and calcium"]
  vit --> zol["Zoledronate 5 mg,<br/>once"]
  zol --> chk["Calcium within 7 days;<br/>alkaline phosphatase later"]
```

Point at a box to see the recommendation behind it.

Vitamin D first and what counts as a place at risk (skull, spine, near a joint) are general knowledge. Paget can harm hearing.
