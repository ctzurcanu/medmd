---
title: 'Taking a history with an interpreter'
license: ogl-3.0
diagram:
  summary: 'Speak to the patient, not to the interpreter.'
  topic: Emergencies and surgery
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }, { name: 'Translating' }]
  specialties: [General practice]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    lang: [ohid-interpreter-2021/rec]
    pro_: [ohid-interpreter-2021/pro, ohid-interpreter-2021/app]
    want: [ohid-interpreter-2021/ins, ohid-interpreter-2021/must]
    alone: [ohid-interpreter-2021/ins]
    prep: [ohid-interpreter-2021/time]
    talk_: [ohid-interpreter-2021/talk]
    back: [ohid-interpreter-2021/talk]
    rec_: [ohid-interpreter-2021/rec, ohid-interpreter-2021/after]
    ok_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Taking a history with an interpreter' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  lang["Which language and dialect?<br/>Can you read it?"] --> pro_["Offer a trained interpreter: in the<br/>room, by phone or video"]
  pro_ --> want{"Wants a relative<br/>instead?"}
  want -->|"a child: never"| prep
  want -->|an adult| alone["Ask the patient alone; write it down.<br/>Not if violence is possible"]
  want -->|no| prep["Twice the time; tell the interpreter<br/>what it is about"]
  alone --> talk_
  prep --> talk_["Look at the patient; one or<br/>two short sentences"]
  talk_ --> back["Please tell me in your own words<br/>what we agreed"]
  back --> ok_{"Understood?"}
  ok_ -->|no| talk_
  ok_ -->|yes| rec_["Note language and interpreter;<br/>a word with the interpreter after"]
  click alone "/diagrams/partner-violence-screening"
```

Point at a box to see the recommendation behind it.


