---
title: 'Restless or dreamy child: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'At home, at school, and since when?'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Attention deficit disorder with hyperactivity' }]
  specialties: [Paediatrics, Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    both_: [ips-adhd-2019/set]
    one: [ips-adhd-2019/src, ips-adhd-2019/fam]
    exa: [ips-adhd-2019/age]
    dev_: [ips-adhd-2019/dev]
    fam_: [ips-adhd-2019/fam]
    alone_: [ips-adhd-2019/alone]
    hrt: [ips-adhd-2019/heart]
    start: none
    sch: none
    med: none
    help_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Restless or dreamy child: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Cannot sit still, dreams,<br/>forgets, interrupts"] --> both_{"At home and<br/>at school?"}
  both_ -->|only one| one["What is special there? Quarrel,<br/>bullying, too hard, too easy?"]
  both_ -->|both| exa["Since when? How long does the child<br/>play or listen? For the age, too short?"]
  one --> dev_
  exa --> dev_["Speech, reading, hearing, sight,<br/>sleep, snoring?"]
  dev_ --> fam_["Strain at home? The same<br/>in the family?"]
  fam_ --> alone_["Speak with the child alone:<br/>friends, worries, substances"]
  alone_ --> sch["Ask the teacher, with<br/>consent; see reports"]
  sch --> med{"Medicine<br/>planned?"}
  med -->|yes| hrt["Faints or breathless on effort? Heart defect?<br/>Sudden death under 40 in the family?"]
  med -->|no| help_["Help for parents<br/>and school"]
  hrt --> help_
  click hrt "/diagrams/sudden-death-in-the-family"
  click exa "/diagrams/adhd"
```

Point at a box to see the recommendation behind it.

Bullying, hearing, sight and snoring as examples are general knowledge.
