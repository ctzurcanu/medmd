---
title: 'Mesothelioma'
license: nci-text
diagram:
  summary: 'Cancer after asbestos: chest or belly.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Mesothelioma' }]
  specialties: [Oncology, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    fluid: [nci-mesothelioma/c]
    where: none
    belly: [nci-mesothelioma/d]
    st: [nci-mesothelioma/a]
    one: [nci-mesothelioma/a]
    late: [nci-mesothelioma/b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Mesothelioma' }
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
  start["Past asbestos, breathless,<br/>fluid by the lung"] --> fluid["Drain the fluid, take biopsies;<br/>close the space if it returns"]
  fluid --> where{"Where?"}
  where -->|belly| belly["Surgery with heated chemo-<br/>therapy, or chemotherapy"]
  where -->|chest| st{"Early and fit<br/>for surgery?"}
  st -->|yes| one["Surgery, with or<br/>without radiation"]
  st -->|no| late["Nivolumab with ipilimumab,<br/>or chemotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The link with asbestos is general knowledge. In many countries people can claim compensation.
