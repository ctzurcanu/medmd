---
title: "Initial testing for extrapulmonary TB"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which site-specific molecular test to request when TB outside the lungs is suspected."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Extrapulmonary tuberculosis" }, { name: "Tuberculous meningitis" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Nervous system", "Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    start: [who-tb-diagnosis-2026/meningeal, who-tb-diagnosis-2026/other-sites]
    site: [who-tb-diagnosis-2026/meningeal, who-tb-diagnosis-2026/other-sites]
    csf: [who-tb-diagnosis-2026/meningeal]
    focus: [who-tb-diagnosis-2026/other-sites]
    node: [who-tb-diagnosis-2026/other-sites]
    pleural: [who-tb-diagnosis-2026/other-sites]
    fluid: [who-tb-diagnosis-2026/other-sites]
    molecular: [who-tb-diagnosis-2026/meningeal, who-tb-diagnosis-2026/other-sites]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Initial testing for extrapulmonary TB" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: meninges, label: "Meninges", select: ["ZA:collection:Meninges"], view: front }
      - { id: pleura, label: "Pleura", select: ["ZA:Pleura"], view: front }
links:
  - { from: 'box:csf', to: meninges, type: shown-on-body }
  - { from: 'box:pleural', to: pleura, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected extrapulmonary TB"]
  site{"Meningitis suspected?"}
  csf["Request testing on cerebrospinal fluid"]
  focus{"Other site of concern?"}
  node["Lymph node aspirate"]
  pleural["Pleural fluid or tissue"]
  fluid["Fluid from the affected joint, peritoneum or pericardium"]
  molecular["Request a low-complexity automated molecular test"]
  start --> site
  site -->|Yes| csf
  site -->|No| focus
  focus -->|Node| node
  focus -->|Pleura| pleural
  focus -->|Other listed site| fluid
  csf --> molecular
  node --> molecular
  pleural --> molecular
  fluid --> molecular
```

These are initial diagnostic requests for clinicians. This pathway covers the sites explicitly listed by WHO. The certainty of evidence varies by site.
