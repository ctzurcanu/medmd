---
title: "Reassessing pain after serious injury"
license: us-government-work
diagram:
  summary: "Use intubation status to set the monitoring interval and check for injury when pain worsens."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Acute pain" }, { name: "Trauma" }]
  specialties: [Emergency medicine, Intensive care, Anaesthesia]
  systems: [Nervous system]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-pain-2021/p6-assessment]
    tube: [jts-pain-2021/p6-interval, jts-pain-2021/p6-intubated]
    regular: [jts-pain-2021/p6-interval]
    continuous: [jts-pain-2021/p6-intubated]
    rising: [jts-pain-2021/p4-causes, jts-pain-2021/p6-intubated]
    repeat: [jts-pain-2021/p6-interval, jts-pain-2021/p6-intubated]
    check: [jts-pain-2021/p4-causes, jts-pain-2021/p6-intubated]
    limb: [jts-pain-2021/p12-limb]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reassessing pain after serious injury" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Assess pain early after serious injury"] --> tube{"Intubated?"}
  tube -->|no| regular["Reassess pain<br/>every 1–4 hours"]
  tube -->|yes| continuous["Monitor pain relief<br/>continuously"]
  regular --> rising{"Increasing pain or signs<br/>of inadequate relief?"}
  continuous --> rising
  rising -->|no| repeat["Keep monitoring"]
  rising -->|yes| check["Look for a missed injury,<br/>compartment syndrome or deterioration"]
  check -->|awake, limb at risk| limb["Rising analgesic needs warrant<br/>urgent assessment for<br/>compartment syndrome"]
```

Point at a box to see its supporting recommendation.

Agitation, a rapid pulse or high blood pressure can have several causes in an intubated patient. Check for medical or surgical deterioration before escalating pain treatment.
