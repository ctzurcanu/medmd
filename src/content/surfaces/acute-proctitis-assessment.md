---
title: "Acute proctitis: tests and early treatment"
license: cdc-public-domain
diagram:
  summary: "Which findings support treatment while test results are pending after receptive anal exposure?"
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Proctitis" }, { name: "Sexually transmitted diseases" }]
  specialties: [Sexual health, "Infectious diseases", "Gastroenterology", "General practice"]
  systems: ["Digestive system"]
  stages: ["Diagnosis", "Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    start: [cdc-proctitis-2021/symptoms]
    workup: [cdc-proctitis-2021/tests]
    findings: [cdc-proctitis-2021/early]
    access: [cdc-proctitis-2021/early]
    early: [cdc-proctitis-2021/early]
    ulcers: [cdc-proctitis-2021/herpes]
    cover: [cdc-proctitis-2021/herpes]
    assess: [cdc-proctitis-2021/lgv]
    followup: [cdc-proctitis-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute proctitis: tests and early treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: rectum, label: "Rectum", select: ["FMA14544"], view: side }
links:
  - { from: 'box:start', to: rectum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Symptoms of acute proctitis<br/>after receptive anal exposure"]
  workup["Anoscopy and Gram stain of exudate<br/>Check for HIV, syphilis, herpes,<br/>chlamydia and gonorrhoea"]
  findings{"Exudate on examination or<br/>neutrophils on Gram stain?"}
  access{"Anoscopy or Gram stain unavailable<br/>and presentation consistent<br/>with acute proctitis?"}
  early["Start presumptive treatment<br/>while awaiting results"]
  ulcers{"Painful perianal ulcers or<br/>mucosal ulcers on anoscopy?"}
  cover["Include treatment for herpes"]
  assess["Assess for LGV"]
  followup(["Tailor follow-up to the cause<br/>and severity"])
  start --> workup
  workup --> findings
  findings -->|yes| early
  findings -->|no or unknown| access
  access -->|yes| early
  access -->|no| assess
  early --> ulcers
  ulcers -->|yes| cover
  ulcers -->|no| assess
  cover --> assess
  assess --> followup
  click assess "/diagrams/lymphogranuloma-venereum"
```

The diagram covers suspected sexually acquired **acute proctitis**. Bloody discharge, ulcers or a persistent urge to pass stool also warrant assessment for lymphogranuloma venereum (LGV).
