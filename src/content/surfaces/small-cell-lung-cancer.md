---
title: 'Small cell lung cancer'
license: nci-text
diagram:
  summary: 'Limited or extensive.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Small cell lung cancer' }]
  specialties: [Oncology, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-sclc/a]
    lim: [nci-sclc/a]
    rt: [nci-sclc/b, nci-sclc/c]
    crt: [nci-sclc/b]
    chem: [nci-sclc/c]
    dur: [nci-sclc/b]
    ext: [nci-sclc/d]
    resp: [nci-sclc/e]
    br: [nci-sclc/e]
    rec: [nci-sclc/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Small cell lung cancer' }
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
  start["Small cell<br/>lung cancer"] --> lim{"Only one lung and<br/>nearby nodes?"}
  lim -->|yes| rt{"Radiation<br/>possible?"}
  rt -->|yes| crt["Chemotherapy with<br/>radiation"]
  rt -->|no| chem["Chemotherapy<br/>alone"]
  crt --> dur["Then<br/>durvalumab"]
  lim -->|no| ext["Chemotherapy with<br/>immunotherapy"]
  dur --> resp{"Complete<br/>response?"}
  chem --> resp
  ext --> resp
  resp -->|yes| br["Radiation to the brain<br/>may prevent spread"]
  resp -->|no, or returns| rec["Other medicines,<br/>relief"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. For the other kind see [lung cancer treatment](../lung-cancer-treatment/).
