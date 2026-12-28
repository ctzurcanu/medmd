---
title: 'First seizure: what to ask'
license: cc-by-4.0
diagram:
  summary: 'The witness knows more than the patient.'
  topic: Brain and nerves
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Seizures' }, { name: 'Epilepsy' }]
  specialties: [Neurology, Emergency medicine]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [dgn-seizure-2019/wit]
    see: [dgn-seizure-2019/type]
    like: none
    faint: none
    cause: [dgn-seizure-2019/acute, dgn-seizure-2019/sleep]
    ac: [dgn-seizure-2019/acute]
    un: [dgn-seizure-2019/fam, dgn-seizure-2019/recur]
    test: [dgn-seizure-2019/test]
    dr: [dgn-seizure-2019/drive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'First seizure: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:test', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Call the witness;<br/>ask for a phone video"] --> see["How did it begin, stiff or jerking, one side or both,<br/>eyes, how long, how was the person after?"]
  see --> like{"Does it sound<br/>like a seizure?"}
  like -->|"limp, pale, quickly well"| faint["More likely<br/>a faint"]
  like -->|yes| test["Examination, blood tests and<br/>brain imaging for everyone"]
  test --> cause{"Present cause: alcohol, drugs, low sugar or<br/>salt, fever, stroke, head injury?"}
  cause -->|yes| ac["Treat<br/>the cause"]
  cause -->|"no, or only little sleep"| un["Earlier small attacks, birth, family?<br/>Judge the risk of a second one"]
  ac --> dr["Tell about driving,<br/>heights and swimming"]
  un --> dr
  click faint "/diagrams/fainting-history"
```

Point at a box to see the recommendation behind it.

The single questions, the causes by name, heights and swimming are general knowledge.
