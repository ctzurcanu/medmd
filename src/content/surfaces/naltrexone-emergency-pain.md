---
title: 'Emergency pain relief during naltrexone treatment'
license: samhsa
diagram:
  summary: 'Account for persistent opioid blockade and identify when continuous anaesthesia monitoring is necessary.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }, { name: 'Acute pain' }]
  specialties: [Addiction medicine, Anaesthesia, Emergency medicine]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/naltrexone-emergency-pain-form]
    route: [samhsa-tip63-2021/naltrexone-emergency-pain-form]
    tablet: [samhsa-tip63-2021/naltrexone-emergency-pain-form]
    depot: [samhsa-tip63-2021/naltrexone-emergency-pain-form]
    relief: [samhsa-tip63-2021/naltrexone-emergency-pain-relief]
    need: [samhsa-tip63-2021/naltrexone-emergency-pain-monitor]
    safe: [samhsa-tip63-2021/naltrexone-emergency-pain-monitor]
    review: [samhsa-tip63-2021/naltrexone-emergency-pain-relief]
    counselling: [samhsa-tip63-2021/naltrexone-emergency-pain-risk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Emergency pain relief during naltrexone treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Patient taking naltrexone<br/>needs emergency analgesia"] --> route{"Which formulation and<br/>when was it last given?"}
  route -->|Oral| tablet["Blockade may last up to 72 hours"]
  route -->|Extended-release injection| depot["Drug may be present for<br/>a month or longer"]
  tablet --> relief["Involve pain specialists and use<br/>nonopioid or regional options"]
  depot --> relief
  relief --> need{"Opioid treatment<br/>unavoidable?"}
  need -->|Yes| safe(["Continuous monitoring in an<br/>anaesthesia care setting"])
  need -->|No| review(["Reassess pain relief regularly"])
  review --> counselling(["Explain overdose risk as<br/>blockade wanes"])
  safe --> counselling
```

Elapsed time alone cannot establish that blockade has ended. Patients should never try to overcome it by taking extra opioids.
