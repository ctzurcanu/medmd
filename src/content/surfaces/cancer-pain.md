---
title: 'Cancer pain'
license: za-ndoh
diagram:
  summary: 'Finding the right dose of morphine.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cancer pain' }]
  specialties: [Palliative care, Oncology, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pain/b]
    en: [za-pain/b]
    go: [za-pain/b]
    mor: [za-pain/e, za-pain/f, za-pain/g]
    brk: [za-pain/h]
    ext: [za-pain/h]
    day: [za-pain/i]
    up: [za-pain/i]
    slow: [za-pain/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer pain' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Cancer pain: paracetamol,<br/>ibuprofen if safe"] --> en{"Enough?"}
  en -->|yes| go["Go on"]
  en -->|no| mor["Morphine every 4 hours<br/>and a laxative"]
  mor --> brk{"Pain between<br/>doses?"}
  brk -->|yes| ext["Extra dose, the same size;<br/>next one on time"]
  ext --> day["Add up the extra doses<br/>of 24 hours"]
  day --> up["Raise each regular dose<br/>by one sixth of that"]
  up --> brk
  brk -->|no| slow["Slow-release morphine<br/>every 12 hours"]
```

Point at a box to see the recommendation behind it.

Example: three extra doses of 10 mg make 30 mg, so each regular dose goes up by 5 mg. There is no maximum dose. For bone metastases, ask a specialist about a bisphosphonate.
