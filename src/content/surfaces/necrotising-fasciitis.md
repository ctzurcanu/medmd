---
title: 'Suspected necrotising fasciitis in adults'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Emergency surgical assessment, antibiotics and sampling without waiting for imaging.'
  topic: 'Emergencies and surgery'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Necrotising fasciitis' }, { name: 'Fournier gangrene' }]
  specialties: [Surgery, Emergency medicine, Infectious diseases]
  systems: [Skin, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [who-aware-2022/37-signs]
    now: [who-aware-2022/37-surgery, who-aware-2022/37-urgent]
    operate: [who-aware-2022/37-surgery]
    sample: [who-aware-2022/37-samples]
    watch: [who-aware-2022/37-urgent]
    shock: [who-aware-2022/37-urgent]
    sepsis: [who-aware-2022/37-urgent]
    narrow: [who-aware-2022/37-samples]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected necrotising fasciitis in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Possible necrotising fasciitis<br/>Severe pain out of proportion<br/>or rapidly advancing skin changes"] --> now["Call surgery immediately<br/>Start IV antibiotics in parallel"]
  now --> operate["Explore and remove dead tissue<br/>Do not wait for imaging"]
  operate --> sample["Send deep tissue for<br/>microscopy and culture"]
  sample --> narrow(["Narrow treatment as<br/>results allow"])
  now --> watch["Monitor closely for<br/>sepsis and shock"]
  watch --> shock{"Suspect sepsis<br/>or shock?"}
  shock -->|yes| sepsis(["Start emergency sepsis care"])
  shock -->|no| watch
  click sepsis "/diagrams/sepsis-adults"
```

Bruising or blisters can spread rapidly. Severe perineal pain with tissue death can indicate Fournier gangrene. Obtain blood cultures before antibiotics if feasible without delay. Continue surgical care while treating sepsis.
