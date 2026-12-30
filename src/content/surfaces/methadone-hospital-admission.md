---
title: 'Hospital admission during methadone maintenance'
license: samhsa
diagram:
  summary: 'Prevent duplicate dosing, account for missed doses and distinguish maintenance treatment from acute analgesia.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }, { name: 'Acute pain' }]
  specialties: [Addiction medicine, Internal medicine, Pain medicine]
  systems: [Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/methadone-hospital-admission-confirm]
    secure: [samhsa-tip63-2021/methadone-hospital-admission-supply]
    verify: [samhsa-tip63-2021/methadone-hospital-admission-confirm]
    clear: [samhsa-tip63-2021/methadone-hospital-admission-confirm, samhsa-tip63-2021/methadone-hospital-admission-supply]
    review: [samhsa-tip63-2021/methadone-hospital-admission-confirm, samhsa-tip63-2021/methadone-hospital-admission-supply]
    give: [samhsa-tip63-2021/methadone-hospital-admission-pain, samhsa-tip63-2021/methadone-hospital-admission-supply]
    pain: [samhsa-tip63-2021/methadone-hospital-admission-pain]
    treat: [samhsa-tip63-2021/methadone-hospital-admission-pain]
    discharge: [samhsa-tip63-2021/methadone-hospital-admission-handover]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hospital admission during methadone maintenance' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Admission during methadone maintenance"] --> secure["Secure take-home supplies to<br/>avoid duplicate dosing"]
  secure --> verify["Call the programme for dose,<br/>last administration and take-home supply"]
  verify --> clear{"Recent daily use verified<br/>and no contraindication?"}
  clear -->|No or unsure| review(["Resolve missed doses or safety<br/>concerns before a full dose"])
  clear -->|Yes| give["Continue verified treatment and<br/>monitor for sedation"]
  give --> pain{"Acute pain?"}
  pain -->|Yes| treat["Plan additional analgesia<br/>with the patient and team"]
  pain -->|No| discharge(["Coordinate the next dose and<br/>discharge medicines with the programme"])
  treat --> discharge
```

The prescribed amount and the amount actually taken may differ. A patient who has missed several days can be harmed by an unverified maintenance dose. The maintenance dose alone may not cover acute pain.
