---
title: '“I am allergic to it”: is it true?'
license: cc-by-4.0
diagram:
  summary: 'Side effect, old story, or real danger.'
  topic: Skin and allergy
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Drug hypersensitivity' }]
  specialties: [Allergology, General practice, Pharmacy]
  systems: [Immune system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    who_: [low-risk-label-2024/none]
    side: [low-risk-label-2024/none]
    bad: [low-risk-label-2024/severe]
    old: [low-risk-label-2024/low]
    test_: [low-risk-label-2024/test]
    pain: [low-risk-label-2024/nsaid]
    start: none
    free: none
    keep: none
    free2: none
    clinic: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: '“I am allergic to it”: is it true?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Allergic to a medicine: tell me<br/>exactly what happened"] --> who_{"You yourself, or<br/>a relative?"}
  who_ -->|only a relative| free["Not an allergy: correct<br/>the file"]
  who_ -->|myself| bad{"Blisters, skin peeling, swollen throat,<br/>collapse, hospital?"}
  bad -->|yes| keep["Never again;<br/>allergy clinic"]
  bad -->|no| side{"Only nausea, diarrhoea,<br/>headache?"}
  side -->|yes| free2["Side effect: write it<br/>as such"]
  side -->|no| old{"More than a year ago, and not<br/>within the first hour?"}
  old -->|yes| test_["Low risk: test dose under<br/>supervision may clear it"]
  old -->|no| clinic["Allergy clinic<br/>first"]
  test_ --> pain["Asthma or nasal polyps?<br/>Ask about aspirin, ibuprofen"]
  click keep "/diagrams/drug-allergy-history"
  click test_ "/diagrams/penicillin-allergy-label"
```

Point at a box to see the recommendation behind it.

Most of the evidence is on penicillin. The test dose belongs in the hands of trained staff.
