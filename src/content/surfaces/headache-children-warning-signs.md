---
title: 'Headache in a child: warning signs'
license: cc-by-4.0
diagram:
  summary: 'Night, morning, sudden, changed.'
  topic: Children and adolescents
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Headache' }]
  specialties: [Paediatrics, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    start: [it-ped-headache-2022/hist]
    sud: [it-ped-headache-2022/sud]
    fev: none
    night: [it-ped-headache-2022/wake]
    chg: [it-ped-headache-2022/chg, it-ped-headache-2022/mood]
    risk: [it-ped-headache-2022/age, it-ped-headache-2022/risk]
    emer: [it-ped-headache-2022/sud]
    soon: [it-ped-headache-2022/wake, it-ped-headache-2022/chg]
    spec: [it-ped-headache-2022/risk]
    diary: [it-ped-headache-2022/diary]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Headache in a child: warning signs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:soon', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with headache:<br/>ask, then examine"] --> sud{"Sudden and<br/>very severe?"}
  sud -->|yes| emer["Emergency"]
  sud -->|no| fev{"Fever with stiff neck,<br/>drowsy, seizure?"}
  fev -->|yes| emer
  fev -->|no| night{"Wakes from it, worse lying,<br/>coughing or straining?"}
  night -->|yes| soon["Pressure in the skull?<br/>Eye background, imaging"]
  night -->|no| chg{"Growing, changed, new behaviour,<br/>learning worse?"}
  chg -->|yes| soon
  chg -->|no| risk{"Under 5, head injury, sickle cell,<br/>shunt, tumour, clotting trouble?"}
  risk -->|yes| spec["Children's<br/>specialist"]
  risk -->|no| diary["Headache diary; food, sleep,<br/>screens, school, medicines"]
```

Point at a box to see the recommendation behind it.

Meningitis signs, the eye background and the everyday triggers are general knowledge.
