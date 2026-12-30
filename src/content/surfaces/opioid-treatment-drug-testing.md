---
title: 'Unexpected drug tests during opioid treatment'
license: samhsa
diagram:
  summary: 'Check which substances the test detects, confirm disputed findings and adjust treatment after repeated evidence of nonprescribed opioid use.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }]
  specialties: [General practice, Addiction medicine]
  systems: [Nervous system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/opioid-treatment-drug-testing-select]
    coverage: [samhsa-tip63-2021/opioid-treatment-drug-testing-select]
    specific: [samhsa-tip63-2021/opioid-treatment-drug-testing-select]
    timing: [samhsa-tip63-2021/opioid-treatment-drug-testing-limits]
    disputed: [samhsa-tip63-2021/opioid-treatment-drug-testing-limits]
    lab: [samhsa-tip63-2021/opioid-treatment-drug-testing-limits]
    review: [samhsa-tip63-2021/opioid-treatment-drug-testing-repeat]
    discuss: [samhsa-tip63-2021/opioid-treatment-drug-testing-limits]
    reassess: [samhsa-tip63-2021/opioid-treatment-drug-testing-repeat]
    change: [samhsa-tip63-2021/opioid-treatment-drug-testing-support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Unexpected drug tests during opioid treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Unexpected result during office-based<br/>opioid use disorder treatment"] --> coverage{"Does the assay detect<br/>the opioid in question?"}
  coverage -->|No or unclear| specific(["Check the panel and request<br/>a substance-specific test"])
  coverage -->|Yes| timing["Review detection time, cut-off<br/>and cross-reactivity"]
  timing --> disputed{"Patient disputes the result?"}
  disputed -->|Yes| lab["Obtain laboratory confirmation"]
  disputed -->|No| review{"Repeated evidence of<br/>nonprescribed opioid use?"}
  lab --> review
  review -->|No| discuss(["Discuss the finding in context"])
  review -->|Yes| reassess["Review adherence, dose adequacy<br/>and treatment response together"]
  reassess --> change(["Consider closer follow-up, observed<br/>dosing or a different treatment plan"])
```

A negative result on a standard opiate panel cannot establish absence of fentanyl or buprenorphine. Testing should inform clinical decisions. It cannot by itself explain why someone missed medication.
