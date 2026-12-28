---
title: 'Do you bleed easily? What to ask'
license: us-government-work
diagram:
  summary: 'Three questions, best before every operation.'
  topic: Blood
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Hemorrhagic disorders' }, { name: 'Von Willebrand diseases' }]
  specialties: [Haematology, Surgery, General practice]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [nhlbi-vwd-2008/q1]
    q2: [nhlbi-vwd-2008/q2]
    q3: [nhlbi-vwd-2008/q3]
    any: [nhlbi-vwd-2008/q1, nhlbi-vwd-2008/q2, nhlbi-vwd-2008/q3]
    ok: none
    more: [nhlbi-vwd-2008/more]
    lab: [nhlbi-vwd-2008/lab]
    norm: [nhlbi-vwd-2008/lab]
    ref: [nhlbi-vwd-2008/ref]
    stop: [nhlbi-vwd-2008/q3]
    plan: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Do you bleed easily? What to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Bled long after surgery, teeth, injury, birth?<br/>Heavy periods? Bruises with lumps?"] --> q2["Liver, kidney, blood or<br/>bone marrow disease?"]
  q2 --> q3["Aspirin, pain tablets,<br/>blood thinners?"]
  q3 --> any{"Any<br/>yes?"}
  any -->|no| ok["No clotting<br/>tests needed"]
  any -->|only medicines| stop["Plan with the doctor<br/>what to pause"]
  any -->|yes| more["Relatives? Nosebleeds over 10 minutes? Small<br/>wounds, stool, anaemia, transfusion?"]
  more --> lab["Blood count, PT, PTT, fibrinogen;<br/>strong history: von Willebrand tests"]
  lab --> norm{"Clear<br/>answer?"}
  norm -->|no| ref["Clotting specialist<br/>before surgery"]
  norm -->|yes| plan["Plan for<br/>the operation"]
```

Point at a box to see the recommendation behind it.

Leaving out tests when all answers are no, and pausing medicines, are general knowledge.
