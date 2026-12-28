---
title: 'Suspected sexual abuse of a child: how to ask'
license: cc-by-4.0
diagram:
  summary: 'Few, open questions; the exact words count.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Child abuse, sexual' }]
  specialties: [Paediatrics, Gynaecology]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    start: [csa-dx-2024/sep]
    par: [csa-dx-2024/par]
    safe: none
    calm: [csa-dx-2024/calm, csa-dx-2024/gen]
    names: [csa-dx-2024/names]
    open_: [csa-dx-2024/open]
    dont: [csa-dx-2024/open]
    write: [csa-dx-2024/words]
    exam: [csa-dx-2024/exam]
    rep: none
    team: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected sexual abuse of a child: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Speak with the parent<br/>and the child separately"] --> par["Parent: what made you think so? Since when?<br/>Behaviour, pain, who lives at home?"]
  par --> safe{"Is the child safe<br/>at home tonight?"}
  safe -->|no| rep["Child protection now;<br/>hospital if needed"]
  safe -->|yes| calm["Child: hobbies first; tell me<br/>why you are here today"]
  rep --> calm
  calm --> names["What do you call<br/>these parts?"]
  names --> open_["Tell me about it.<br/>And then what happened?"]
  open_ --> dont["Never: did he touch you there?<br/>No yes-or-no, no repeating"]
  dont --> write["Write down question and<br/>answer word for word"]
  write --> exam["Examination by a trained doctor;<br/>normal findings exclude nothing"]
  exam --> team["Child protection team: one full<br/>interview by a trained person"]
```

Point at a box to see the recommendation behind it.

Safety tonight, reporting and the trained interviewer are general knowledge; the duty to report differs between countries.
