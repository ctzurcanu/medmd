---
title: 'From one complaint to the right questions'
license: cc-by-4.0
diagram:
  summary: 'SOCRATES, then think, then ask what separates the causes.'
  topic: Emergencies and surgery
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }]
  specialties: [Emergency medicine, General practice, Internal medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    dang: none
    act: none
    site: [ccd-history-2020/soc]
    char_: [ccd-history-2020/soc]
    tim: [ccd-history-2020/soc]
    list: [ccd-history-2020/diff]
    sep: [ccd-history-2020/sem, ccd-history-2020/ex]
    ctx: [ccd-history-2020/diff]
    fit: [ccd-history-2020/sem]
    exam: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'From one complaint to the right questions' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Main complaint, in the<br/>patient's own words"] --> dang{"In danger<br/>now?"}
  dang -->|yes| act["Treat first"]
  dang -->|no| site["Where, since when,<br/>sudden or slow?"]
  site --> char_["What is it like, how strong,<br/>does it spread?"]
  char_ --> tim["Always or on and off, what else came with<br/>it, what makes it worse or better?"]
  tim --> list["Name 3–5 possible causes, among<br/>them the dangerous ones"]
  list --> sep["For each: the one question that<br/>speaks for or against it"]
  sep --> ctx["Earlier illnesses, medicines, family,<br/>work: what changes the odds?"]
  ctx --> fit{"Does one<br/>fit?"}
  fit -->|no| list
  fit -->|yes| exam["Examine and test<br/>what is left open"]
```

Point at a box to see the recommendation behind it.

The question of danger, the number of causes and the last step are general knowledge.
