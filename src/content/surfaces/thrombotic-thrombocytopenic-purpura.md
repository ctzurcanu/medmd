---
title: 'TTP: clots in the smallest vessels'
license: cc-by-nc-4.0
diagram:
  summary: 'Few platelets with broken red cells is an emergency.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thrombotic thrombocytopenic purpura' }]
  specialties: [Haematology, Intensive care, Emergency medicine]
  systems: [Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    score: [gulf-ttp-2022/plas]
    likely: [gulf-ttp-2022/plas]
    other: none
    blood: [gulf-ttp-2022/ad]
    pex: [gulf-ttp-2022/pex, gulf-ttp-2022/ster]
    capla: [gulf-ttp-2022/capla]
    res: [gulf-ttp-2022/ad]
    on: [gulf-ttp-2022/ster]
    stop: none
    fu: [gulf-ttp-2022/ad]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'TTP: clots in the smallest vessels' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Few platelets and anaemia with<br/>broken red cells on the smear"] --> score["PLASMIC<br/>score"]
  score --> likely{"TTP<br/>likely?"}
  likely -->|no| other["Look for<br/>other causes"]
  likely -->|yes| blood["Blood for ADAMTS13,<br/>do not wait for it"]
  blood --> pex["Plasma exchange every day<br/>and corticosteroid"]
  pex --> capla["Add caplacizumab"]
  capla --> res{"ADAMTS13<br/>under 10%?"}
  res -->|yes| on["Go on;<br/>add rituximab"]
  res -->|no| stop["Stop; look for<br/>another cause"]
  on --> fu["ADAMTS13 regularly:<br/>it can return"]
```

Point at a box to see the recommendation behind it.

No platelet transfusion unless bleeding threatens life. That, the 10% and the regular checks are general knowledge.
