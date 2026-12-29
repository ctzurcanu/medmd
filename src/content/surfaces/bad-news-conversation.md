---
title: 'Before bad news: ask first, then tell'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'What does the person know, and want to know?'
  topic: Mental health and substance use
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Truth disclosure' }, { name: 'Physician-patient relations' }]
  specialties: [General practice, Oncology, Palliative care]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    prep: [ips-badnews-2023/prep]
    know_: [ips-badnews-2023/know]
    want_: [ips-badnews-2023/want]
    later: [ips-badnews-2023/want]
    warn_: [ips-badnews-2023/warn]
    tell_: [ips-badnews-2023/tell]
    feel_: [ips-badnews-2023/feel]
    next_: [ips-badnews-2023/next]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before bad news: ask first, then tell' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  prep["Know the facts. Quiet room, time,<br/>chairs. Who should be there?"] --> know_["Ask: what do you know so far?<br/>What do you think it is?"]
  know_ --> want_{"Ask: do you want<br/>to hear the details?"}
  want_ -->|not now| later["Respect it. Offer to answer<br/>later, or to tell someone else"]
  want_ -->|yes| warn_["Warn first: I am afraid<br/>the news is serious"]
  warn_ --> tell_["Plain words, small pieces;<br/>stop and check"]
  tell_ --> feel_["Be silent, watch, name<br/>the feeling, stay near"]
  feel_ --> next_["Next step and next date;<br/>what are your questions?"]
  later --> next_
```

Point at a box to see the recommendation behind it.

Telling someone else in place of the person needs consent; that and being silent are general knowledge.
