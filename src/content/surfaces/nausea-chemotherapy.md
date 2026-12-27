---
title: 'Preventing nausea from chemotherapy'
license: cc-by-4.0
diagram:
  summary: 'The risk of the medicine decides.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chemotherapy-induced nausea' }]
  specialties: [Oncology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    risk: none
    ola: [jsco-antiemesis-2023/high]
    four: [jsco-antiemesis-2023/high, jsco-antiemesis-2023/short]
    three: [jsco-antiemesis-2023/three]
    two: [jsco-antiemesis-2023/mod]
    one: none
    none: [jsco-antiemesis-2023/min]
    ok: [jsco-antiemesis-2023/ant]
    up: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing nausea from chemotherapy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Before the first<br/>chemotherapy"] --> risk{"Risk of vomiting<br/>of the medicines?"}
  risk -->|high| ola{"Olanzapine<br/>possible?"}
  ola -->|yes| four["Olanzapine, 5-HT3 blocker, NK1<br/>blocker, dexamethasone"]
  ola -->|no| three["The other<br/>three"]
  risk -->|moderate| two["Palonosetron and<br/>dexamethasone"]
  risk -->|low| one["One<br/>medicine"]
  risk -->|minimal| none["None"]
  four --> ok{"Nausea<br/>anyway?"}
  two --> ok
  ok -->|yes| up["Step up from the<br/>next cycle"]
```

Point at a box to see the recommendation behind it.

In Japan olanzapine is not given to people with diabetes; it also makes sleepy. That, one medicine for low risk and stepping up are general knowledge.
