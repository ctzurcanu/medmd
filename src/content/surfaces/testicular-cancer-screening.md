---
title: 'Testicular cancer screening'
license: uspstf
diagram:
  summary: 'Which routine examinations the USPSTF advises against, and when a testicular concern falls outside that advice.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Testicular cancer' }, { name: 'Undescended testicle' }]
  specialties: [General practice, Urology]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Adolescents, Men]
  boxes:
    start: [uspstf-testicular-2011/scope]
    sign: [uspstf-testicular-2011/scope]
    assess: [uspstf-testicular-2011/scope]
    prior: [uspstf-testicular-2011/scope]
    other: [uspstf-testicular-2011/scope]
    avoid: [uspstf-testicular-2011/avoid]
    reason: [uspstf-testicular-2011/reason]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Testicular cancer screening' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adolescent or adult male"] --> sign{"Testicular symptoms<br/>or new finding?"}
  sign -->|Yes| assess(["Evaluate the concern directly"])
  sign -->|No| prior{"History of an<br/>undescended testicle?"}
  prior -->|Yes| other(["This group was not studied<br/>in the screening review"])
  prior -->|No| avoid["Do not screen by routine<br/>clinician or self-examination"]
  avoid --> reason(["Explain the low expected benefit<br/>and potential for false alarms"])
```

A new lump warrants clinical assessment. Acute scrotal pain can be an emergency. See [testicular torsion](../testicular-torsion/).
