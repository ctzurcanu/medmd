---
title: 'Cancer of the adrenal gland'
license: nci-text
diagram:
  summary: 'Rare: test hormones before anything is cut.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Adrenocortical carcinoma' }]
  specialties: [Oncology, Endocrinology]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    horm: [nci-adrenal/d]
    ph: [nci-adrenal/d]
    al: none
    scan: [nci-adrenal/d]
    spr: [nci-adrenal/a, nci-adrenal/c]
    op: [nci-adrenal/a]
    adj: [nci-adrenal/b]
    far: [nci-adrenal/c]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the adrenal gland' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Large lump in the adrenal gland, high<br/>pressure, or signs of too much hormone"] --> horm["Cortisol, dexamethasone test,<br/>blood hormones, potassium"]
  horm --> ph{"Phaeochromocytoma<br/>possible?"}
  ph -->|yes| al["Exclude it first: no needle,<br/>no surgery before"]
  ph -->|no| scan["CT or MRI<br/>of the body"]
  al --> scan
  scan --> spr{"Spread to<br/>distant places?"}
  spr -->|no| op["Remove the adrenal gland<br/>and large lymph nodes"]
  op --> adj["Ask about additional treatment<br/>or a study"]
  spr -->|yes| far["Chemotherapy, radiation or surgery<br/>against symptoms; studies"]
  adj --> fu["Scans and hormones<br/>for years"]
  far --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. First signs, the warning about a needle and the scans for years are general knowledge. See [phaeochromocytoma](../phaeochromocytoma/).
