---
title: 'Ovarian cancer screening'
license: uspstf
diagram:
  summary: 'When family history calls for inherited risk assessment and why routine CA-125 testing or ultrasound can lead to unnecessary surgery.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Ovarian cancer' }, { name: 'Hereditary breast and ovarian cancer' }]
  specialties: [General practice, Gynaecology]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Women]
  boxes:
    start: [uspstf-ovarian-2018/scope]
    symptoms: [uspstf-ovarian-2018/scope]
    evaluate: [uspstf-ovarian-2018/scope]
    history: [uspstf-ovarian-2018/risk]
    genetics: [uspstf-ovarian-2018/risk]
    specialist: [uspstf-ovarian-2018/scope]
    avoid: [uspstf-ovarian-2018/avoid]
    explain: [uspstf-ovarian-2018/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ovarian cancer screening' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: ovaries, type: shown-on-body }
  - { from: 'box:avoid', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Considering an ovarian<br/>cancer screening test"] --> symptoms{"Symptoms or<br/>pelvic mass?"}
  symptoms -->|Yes| evaluate(["Investigate the presenting problem"])
  symptoms -->|No| history{"Hereditary cancer risk?"}
  history -->|Suggestive family history| genetics(["Assess inherited risk"])
  history -->|Known high-risk syndrome| specialist(["Use syndrome-specific care"])
  history -->|No known syndrome or clues| avoid["Do not screen with CA-125,<br/>ultrasound or other tests"]
  avoid --> explain(["Explain the risk of surgery<br/>after a false alarm"])
  click genetics "/diagrams/brca-risk-assessment"
```

Bloating, abdominal pressure and urinary symptoms have many possible causes. If a mass has already been found, see [assessment of an ovarian mass](../ovarian-mass/).
