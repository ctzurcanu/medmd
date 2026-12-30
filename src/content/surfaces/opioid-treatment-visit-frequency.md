---
title: 'Follow-up visits for office-based opioid treatment'
license: samhsa
diagram:
  summary: 'When to maintain frequent visits and when to consider longer intervals with buprenorphine or naltrexone.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }]
  specialties: [General practice, Addiction medicine]
  systems: [Nervous system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/opioid-treatment-visit-frequency-early]
    frequent: [samhsa-tip63-2021/opioid-treatment-visit-frequency-review]
    access: [samhsa-tip63-2021/opioid-treatment-visit-frequency-early]
    adapt: [samhsa-tip63-2021/opioid-treatment-visit-frequency-early]
    check: [samhsa-tip63-2021/opioid-treatment-visit-frequency-review]
    stable: [samhsa-tip63-2021/opioid-treatment-visit-frequency-close, samhsa-tip63-2021/opioid-treatment-visit-frequency-space]
    intensify: [samhsa-tip63-2021/opioid-treatment-visit-frequency-close]
    space: [samhsa-tip63-2021/opioid-treatment-visit-frequency-space]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Follow-up visits for office-based opioid treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Office-based buprenorphine<br/>or naltrexone treatment"] --> frequent["Arrange frequent early contact,<br/>often about weekly"]
  frequent --> access{"Work, travel, cost or<br/>caring responsibilities a barrier?"}
  access -->|Yes| adapt["Adapt scheduling with the patient"]
  access -->|No| check["Check response, side effects,<br/>medication use and safety"]
  adapt --> check
  check --> stable{"Stable health and medication use<br/>with sustained improvement and<br/>no high-risk substance use?"}
  stable -->|No| intensify(["Keep close contact and<br/>address unmet needs"])
  stable -->|Yes| space(["Consider spacing visits,<br/>often to monthly"])
```

Use the history and [drug test results](../opioid-treatment-drug-testing/) together. A longer interval between clinical visits does not change the medication schedule.
