---
title: 'Concussion in adults'
license: us-public-domain
diagram:
  summary: 'Danger signs first, then each symptom.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Concussion' }, { name: 'Traumatic brain injury' }]
  specialties: [Neurology, General practice, Rehabilitation medicine]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [va-mtbi-2021/def]
    red: [va-mtbi-2021/red]
    em: [va-mtbi-2021/red]
    sym: [va-mtbi-2021/pc, va-mtbi-2021/img, va-mtbi-2021/np]
    diz: [va-mtbi-2021/ves]
    cog: [va-mtbi-2021/cog]
    mood: [va-mtbi-2021/psy]
    late: [va-mtbi-2021/new, va-mtbi-2021/hbo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Concussion in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Concussion"] --> red{"Danger signs?"}
  red -->|yes| em["Emergency care"]
  red -->|no| sym{"Main symptom?<br/>No routine scan"}
  sym -->|dizziness| diz["Balance exercises"]
  sym -->|memory, attention| cog["Short trial of cognitive<br/>rehabilitation"]
  sym -->|mood, sleep| mood["Treat as usual"]
  diz --> late["New symptoms after 30 days:<br/>look for another cause"]
  cog --> late
  mood --> late
```

Point at a box to see the recommendation behind it.

Danger signs are falling alertness, unequal pupils, seizures, repeated vomiting, weakness, double vision, growing headache, slurred speech and changed behaviour.
