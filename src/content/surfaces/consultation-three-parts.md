---
title: 'A consultation in three parts'
license: cc-by-nc-4.0
diagram:
  summary: 'First the patient, then the doctor, then both.'
  topic: Mental health and substance use
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }, { name: 'Physician-patient relations' }]
  specialties: [General practice]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [kalymnos-2026/three]
    list: [kalymnos-2026/rec, kalymnos-2026/why]
    more_: [kalymnos-2026/rec]
    ice: [kalymnos-2026/ice]
    sum: [kalymnos-2026/sum]
    right: [kalymnos-2026/sum]
    hist: [kalymnos-2026/doc]
    exam: [kalymnos-2026/doc]
    both: [kalymnos-2026/three]
    end1: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A consultation in three parts' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["What can I<br/>do for you?"] --> list["Listen; only: I see, that sounds<br/>hard. No questions yet"]
  list --> more_{"Anything<br/>else?"}
  more_ -->|yes| list
  more_ -->|no| ice["What do you think it is? What worries<br/>you? What did you hope for today?"]
  ice --> sum["Say it back in<br/>your own words"]
  sum --> right{"Did I get<br/>it right?"}
  right -->|no| list
  right -->|yes| hist["Now the doctor's questions: the symptom,<br/>illnesses, medicines, allergies, family, life"]
  hist --> exam["Examination"]
  exam --> both["Together: what I think, what<br/>you think, what we do"]
  both --> end1["When to come back, and<br/>which signs to look for"]
```

Point at a box to see the recommendation behind it.

The wording of the questions, the list of the history and the last step are general knowledge.
