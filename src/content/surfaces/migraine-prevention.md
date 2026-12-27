---
title: 'Preventing migraine'
license: cc-by-4.0
diagram:
  summary: 'When to start preventive medicine, which one, and when to stop.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Migraine' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Prevention, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    need: [ehf-headache-2019/pind]
    acute: [ehf-headache-2019/pind]
    child: [ehf-headache-2019/pchild]
    spec: [ehf-headache-2019/pchild]
    preg: [ehf-headache-2019/ppreg]
    avoid: [ehf-headache-2019/ppreg, ehf-headache-2019/pdrug]
    drug: [ehf-headache-2019/pdrug, ehf-headache-2019/pdose]
    wait: [ehf-headache-2019/pdose]
    good: [ehf-headache-2019/pdose]
    next: [ehf-headache-2019/pnext, ehf-headache-2019/pdrug]
    stop: [ehf-headache-2019/pstop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing migraine' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Migraine on acute<br/>treatment"] --> need{"Disabled 2 or more days a<br/>month despite good<br/>acute treatment?"}
  need -->|no| acute["Acute treatment<br/>alone"]
  need -->|yes| child{"Child?"}
  child -->|yes| spec["Refer to<br/>a specialist"]
  child -->|no| preg{"Pregnant, or could<br/>become pregnant?"}
  preg -->|yes| avoid["No topiramate or candesartan<br/>in pregnancy; no valproate<br/>at all"]
  preg -->|no| drug["Beta-blocker, amitriptyline,<br/>topiramate or candesartan,<br/>low dose first"]
  avoid --> wait["Allow 2 to 3 months,<br/>with a calendar"]
  drug --> wait
  wait --> good{"Good control?"}
  good -->|no| next["Another class; CGRP<br/>antibodies by specialists"]
  good -->|yes| stop["Taper after 6 months,<br/>at the latest 1 year"]
  next --> wait
```

Point at a box to see the recommendation behind it.

The guideline also accepts prevention when acute treatment is poorly tolerated or is at risk of being used too often. It dates from 2019; CGRP antibodies have become more widely used since.
