---
title: 'Before a first naltrexone dose for opioid use disorder'
license: samhsa
diagram:
  summary: 'Identify recent opioid exposure, withdrawal and situations requiring reassessment before initiating an opioid antagonist.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }, { name: 'Opioid withdrawal' }]
  specialties: [General practice, Addiction medicine]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/naltrexone-first-dose-safety-history]
    acute: [samhsa-tip63-2021/naltrexone-first-dose-safety-stop]
    defer: [samhsa-tip63-2021/naltrexone-first-dose-safety-stop]
    last: [samhsa-tip63-2021/naltrexone-first-dose-safety-history]
    interval: [samhsa-tip63-2021/naltrexone-first-dose-safety-interval]
    hold: [samhsa-tip63-2021/naltrexone-first-dose-safety-stop]
    safety: [samhsa-tip63-2021/naltrexone-first-dose-safety-review]
    doubt: [samhsa-tip63-2021/naltrexone-first-dose-safety-review]
    plan: [samhsa-tip63-2021/naltrexone-first-dose-safety-overdose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before a first naltrexone dose for opioid use disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Considering a first naltrexone dose<br/>for opioid use disorder"] --> acute{"Sedation, intoxication,<br/>withdrawal or dependence?"}
  acute -->|Yes| defer(["Defer and address<br/>the clinical problem"])
  acute -->|No| last["Review last opioid use,<br/>formulation and treatment history"]
  last --> interval{"Adequate opioid-free<br/>interval established?"}
  interval -->|No or uncertain| hold(["Delay initiation and reassess"])
  interval -->|Yes| safety["Review drug tests, liver health,<br/>pregnancy and analgesia needs"]
  safety --> doubt{"Any contraindication or<br/>doubt about opioid clearance?"}
  doubt -->|Yes| hold
  doubt -->|No| plan(["Discuss overdose prevention and<br/>complete supervised initiation planning"])
```

The panel describes typical minimum waits of 7 to 10 days after short-acting opioids and 10 to 14 days after methadone or buprenorphine. These intervals alone cannot exclude residual dependence. This is a safety review, not a dosing protocol.
