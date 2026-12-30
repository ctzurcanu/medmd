---
title: 'Acute pain during buprenorphine maintenance'
license: samhsa
diagram:
  summary: 'Coordinate inpatient analgesia and continuity of treatment for people taking buprenorphine for opioid use disorder.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }, { name: 'Acute pain' }]
  specialties: [Addiction medicine, Pain medicine, Anaesthesia]
  systems: [Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/buprenorphine-hospital-pain-verify]
    plan: [samhsa-tip63-2021/buprenorphine-hospital-pain-plan]
    pain: [samhsa-tip63-2021/buprenorphine-hospital-pain-plan]
    split: [samhsa-tip63-2021/buprenorphine-hospital-pain-mild]
    acute: [samhsa-tip63-2021/buprenorphine-hospital-pain-severe]
    check: [samhsa-tip63-2021/buprenorphine-hospital-pain-handover]
    restart: [samhsa-tip63-2021/buprenorphine-hospital-pain-handover]
    handoff: [samhsa-tip63-2021/buprenorphine-hospital-pain-handover]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute pain during buprenorphine maintenance' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Verify maintenance treatment<br/>with the outpatient team"] --> plan["Discuss pain, preferences and<br/>continuity of buprenorphine"]
  plan --> pain{"Current pain needs?"}
  pain -->|Mild to moderate| split["Consider dividing the usual<br/>daily amount in hospital"]
  pain -->|Severe or inadequately controlled| acute["Coordinate additional analgesia<br/>with pain and addiction teams"]
  split -->|Still painful| acute
  split -->|Controlled| check{"Was buprenorphine interrupted?"}
  acute --> check
  check -->|Yes| restart["Arrange supervised resumption<br/>before discharge when feasible"]
  check -->|No| handoff(["Give the outpatient prescriber<br/>the medication and follow-up plan"])
  restart --> handoff
```

This pathway concerns ongoing maintenance treatment. Most patients can continue it perioperatively. If treatment was interrupted while other opioids were used, reassess before restarting.
