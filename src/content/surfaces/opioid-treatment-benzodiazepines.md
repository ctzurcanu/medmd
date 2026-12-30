---
title: 'Benzodiazepines during opioid agonist treatment'
license: samhsa
diagram:
  summary: 'Manage combined sedation and withdrawal risks without automatically excluding someone from methadone or buprenorphine treatment.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }, { name: 'Benzodiazepine dependence' }]
  specialties: [General practice, Addiction medicine]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-risk]
    discuss: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-contact]
    plan: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-risk]
    severe: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-withdraw]
    hospital: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-withdraw]
    taper: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-outpatient]
    slow: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-outpatient]
    specialist: [samhsa-tip63-2021/opioid-treatment-benzodiazepines-outpatient]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Benzodiazepines during opioid agonist treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:discuss', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Stable patient using benzodiazepines<br/>and receiving or seeking opioid therapy"] --> discuss["Explain respiratory risk and<br/>coordinate with the prescriber<br/>with permission"]
  discuss --> plan["Keep opioid treatment available<br/>while managing sedative risk"]
  plan --> severe{"Risk of severe withdrawal,<br/>seizures or delirium?"}
  severe -->|Yes| hospital(["Assess need for inpatient<br/>medically supervised withdrawal"])
  severe -->|No| taper{"Taper indicated and safe<br/>with outpatient supervision?"}
  taper -->|Yes| slow(["Agree on a gradual monitored taper"])
  taper -->|No| specialist(["Review the treatment setting<br/>and sedative plan with specialists"])
```

Injecting or binge use makes an outpatient taper less suitable. Physical dependence requires careful withdrawal planning. Suspected overdose or respiratory depression needs [emergency care](../opioid-overdose/).
