---
title: 'Before a gene test: the talk'
license: nci-text
diagram:
  summary: 'Why now, what if, and who will be told?'
  topic: Brain and nerves
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Genetic testing' }, { name: 'Genetic counseling' }]
  specialties: [Medical genetics, Oncology, General practice]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    why: [nci-risk-assessment/pre]
    think: [nci-risk-assessment/pre]
    life: [nci-risk-assessment/pre]
    heavy: [nci-risk-assessment/pre]
    fam: [nci-risk-assessment/pre]
    res: [nci-risk-assessment/cons]
    test_: [nci-risk-assessment/cons]
    wait_: none
    do_: none
    later: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before a gene test: the talk' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  why["Why do you want<br/>the test now?"] --> think["What do you think causes the illness?<br/>What do you fear most?"]
  think --> life["Who supports you? How do you<br/>cope with bad news?"]
  life --> heavy{"Depression, a recent<br/>death, a crisis?"}
  heavy -->|yes| wait_["Help with that first;<br/>the test can wait"]
  heavy -->|no| fam["Who in the family would<br/>you tell? Who not?"]
  wait_ --> fam
  fam --> res["Explain: positive, negative<br/>or unclear result"]
  res --> test_{"Understood, and<br/>wants it?"}
  test_ -->|yes| do_["Written consent,<br/>then blood"]
  test_ -->|not yet| later["No hurry; come back<br/>when ready"]
```

Point at a box to see the recommendation behind it.

That the test can wait and the written form are general knowledge; some tests before an operation are urgent.
