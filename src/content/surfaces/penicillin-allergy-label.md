---
title: 'Penicillin allergy: is it real?'
license: cc-by-4.0
diagram:
  summary: 'Who can be tested without an allergist, and removing the label.'
  topic: Infections
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Penicillin allergy' }]
  specialties: [Allergology, General practice]
  systems: [Immune system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [hk-penicillin-2022/hist]
    high: [hk-penicillin-2022/high]
    ref: [hk-penicillin-2022/high]
    ex: [hk-penicillin-2022/ex]
    wait: [hk-penicillin-2022/ex]
    skin: [hk-penicillin-2022/skin]
    neg: [hk-penicillin-2022/skin]
    dpt: [hk-penicillin-2022/dpt]
    ok: [hk-penicillin-2022/late]
    del: [hk-penicillin-2022/del]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Penicillin allergy: is it real?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Label of penicillin allergy:<br/>take the history"] --> high{"Anaphylaxis, urticaria, swelling, breathing,<br/>severe skin or organ<br/>reaction?"}
  high -->|yes| ref["Allergist"]
  high -->|no, low risk| ex{"Pregnant, weak immunity or<br/>active chronic urticaria?"}
  ex -->|yes| wait["Do not test now"]
  ex -->|no| skin["Skin tests"]
  skin --> neg{"Negative?"}
  neg -->|no| ref
  neg -->|yes| dpt["Dose test in 3 steps,<br/>30 minutes apart"]
  dpt --> ok{"No reaction<br/>after 72 hours?"}
  ok -->|yes| del["Remove the label<br/>and explain"]
  ok -->|no| ref
```

Point at a box to see the recommendation behind it.

Low-risk histories include an unknown reaction more than a year ago, a family history only, or stomach upset only. The dose test is done where resuscitation is at hand.
