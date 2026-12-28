---
title: 'The first talk about mental health in hospital'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'From easy questions to hard ones.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Mental disorders' }, { name: 'Interview, psychological' }]
  specialties: [Psychiatry, Internal medicine]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ips-cl-2022/pre]
    clear: [ips-cl-2022/del]
    del_: [ips-cl-2022/del]
    open: [ips-cl-2022/open]
    veg: [ips-cl-2022/veg]
    mood: [ips-cl-2022/int_]
    self: [ips-cl-2022/self]
    risk: [ips-cl-2022/self]
    ext: [ips-cl-2022/ext]
    sub: [ips-cl-2022/sub]
    fam: [ips-cl-2022/fam]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'The first talk about mental health in hospital' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Read the file, talk to the team;<br/>quiet place, sit down"] --> clear{"Awake and<br/>clear?"}
  clear -->|"no, changes during the day"| del_["Delirium: look<br/>for the cause"]
  clear -->|yes| open["Tell me about your illness:<br/>how do you cope with it?"]
  open --> veg["Sleep, appetite,<br/>energy"]
  veg --> mood["Worry, low mood, pain without<br/>cause, recent stress"]
  mood --> self{"Thoughts of<br/>self-harm?"}
  self -->|yes| risk["Assess the risk<br/>now"]
  self -->|no| ext["Anger, suspicion, voices or<br/>things others do not notice"]
  risk --> ext
  ext --> sub["Alcohol, drugs, tobacco,<br/>sleeping pills"]
  sub --> fam["Family, childhood, character;<br/>ask a relative, with consent"]
  click risk "/diagrams/suicide-questions"
```

Point at a box to see the recommendation behind it.

The quiet place, the change during the day and consent are general knowledge.
