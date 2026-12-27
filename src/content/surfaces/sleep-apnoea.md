---
title: 'Sleep apnoea in adults'
license: us-public-domain
diagram:
  summary: 'From snoring to a sleep study and treatment.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Obstructive sleep apnoea' }]
  specialties: [Sleep medicine, Pulmonology, General practice]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [va-osa-2025/stop]
    two: [va-osa-2025/stop]
    no: [va-osa-2025/stop]
    test: [va-osa-2025/test, va-osa-2025/rep]
    ahi: [va-osa-2025/crit]
    none: [va-osa-2025/crit]
    mild: [va-osa-2025/mild, va-osa-2025/wt, va-osa-2025/pos]
    sev: [va-osa-2025/pap, va-osa-2025/auto, va-osa-2025/wt]
    ok: [va-osa-2025/sup]
    sl: [va-osa-2025/sl]
    alt: [va-osa-2025/hns, va-osa-2025/o2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sleep apnoea in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Snoring, pauses in breathing<br/>or daytime tiredness"] --> two{"2 or more STOP<br/>questions positive?"}
  two -->|no| no["Look at other causes;<br/>judge case by case"]
  two -->|yes| test["Sleep study, at home<br/>or in a laboratory"]
  test --> ahi{"Events<br/>per hour?"}
  ahi -->|under 5| none["Not sleep apnoea, or<br/>repeat the test"]
  ahi -->|5–30| mild["Jaw splint or<br/>pressure mask"]
  ahi -->|over 30| sev["Pressure mask,<br/>self-adjusting"]
  mild --> ok{"Works?"}
  sev --> ok
  ok -->|still sleepy| sl["Consider modafinil<br/>or similar"]
  ok -->|mask not tolerated| alt["Support first; then nerve<br/>stimulation or surgery"]
```

Point at a box to see the recommendation behind it.

From 5 to 14 events per hour it counts as sleep apnoea only with symptoms. Losing weight helps when there is excess weight. Oxygen alone is advised against.
