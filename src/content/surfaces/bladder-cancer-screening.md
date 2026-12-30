---
title: 'Bladder cancer screening'
license: uspstf
diagram:
  summary: 'Separate visible blood or an acute urinary change from the uncertain benefit of screening adults with no warning signs.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Bladder cancer' }, { name: 'Haematuria' }]
  specialties: [General practice, Urology]
  systems: [Urinary system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-bladder-2011/scope]
    sign: [uspstf-bladder-2011/scope]
    assess: [uspstf-bladder-2011/scope]
    group: [uspstf-bladder-2011/scope]
    tests: [uspstf-bladder-2011/test]
    evidence: [uspstf-bladder-2011/uncertain]
    harms: [uspstf-bladder-2011/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bladder cancer screening' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult considering a urine test<br/>for bladder cancer"] --> sign{"Visible blood in urine<br/>or acute urinary change?"}
  sign -->|Yes| assess(["Evaluate the symptom directly"])
  sign -->|No| group["No symptoms or only<br/>mild stable urinary symptoms"]
  group --> tests["Considering urine microscopy,<br/>cytology or biomarkers"]
  tests --> evidence["Evidence insufficient to recommend<br/>for or against screening"]
  evidence --> harms(["Discuss possible cystoscopy or<br/>biopsy after a false positive"])
```

This decision concerns whether to start testing. A finding of microscopic blood on an existing urine test calls for a separate assessment.
