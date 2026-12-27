---
title: 'Alcohol withdrawal'
license: cc-by-nc-4.0
diagram:
  summary: 'Benzodiazepines, thiamine and what not to use.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Alcohol withdrawal' }, { name: 'Alcohol dependence' }]
  specialties: [Psychiatry, Emergency medicine, General practice]
  systems: [Mental health, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sev: [bap-dependence-2026/front, bap-dependence-2026/preg]
    home: [bap-dependence-2026/fix, bap-dependence-2026/thio]
    hosp: [bap-dependence-2026/thip, bap-dependence-2026/preg]
    reg: [bap-dependence-2026/fix, bap-dependence-2026/sym]
    fix: [bap-dependence-2026/fix]
    trig: [bap-dependence-2026/sym]
    front: [bap-dependence-2026/front]
    dt: [bap-dependence-2026/anti]
    anti: [bap-dependence-2026/anti]
    rel: [bap-dependence-2026/rel]
    no: [bap-dependence-2026/noeth, bap-dependence-2026/anti]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Alcohol withdrawal' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Stopping alcohol<br/>with dependence"] --> sev{"Risk of severe withdrawal,<br/>or pregnant?"}
  sev -->|no| home["Supervised reducing<br/>benzodiazepine; oral thiamine"]
  sev -->|yes| hosp["Hospital; thiamine<br/>by injection"]
  hosp --> reg{"Which schedule?"}
  reg -->|routine| fix["Fixed dose, reduced over<br/>5 to 10 days"]
  reg -->|trained staff| trig["Dose by symptom<br/>score"]
  reg -->|severe risk| front["Loading doses, with<br/>close monitoring"]
  front --> dt{"Delirium despite<br/>benzodiazepines?"}
  dt -->|yes| anti["An antipsychotic may be added,<br/>never given alone"]
  home --> rel["Then medicine and support<br/>to prevent relapse"]
  fix --> rel
  trig --> rel
  start --> no["Do not treat withdrawal<br/>with alcohol"]
```

Point at a box to see the recommendation behind it.

Seizures, confusion or fever during withdrawal are an emergency. Injected thiamine is for anyone with risk factors for Wernicke-Korsakoff syndrome, such as poor nutrition, also outside hospital.
