---
title: 'Vitamin B12 deficiency'
license: cc-by-4.0
diagram:
  summary: 'Blood and nerves: test, replace, prevent.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vitamin B 12 deficiency' }]
  specialties: [General practice, Haematology, Neurology]
  systems: [Blood, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: [b12-2024/prev]
    lev: [b12-2024/lev]
    more: [b12-2024/lev]
    no1: none
    def: none
    ner: [b12-2024/sev]
    inj: [b12-2024/sev]
    tab: [b12-2024/oral]
    fu: [b12-2024/resp]
    cause: [b12-2024/mal, b12-2024/prev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin B12 deficiency' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tired, tingling feet, sore tongue, large<br/>red cells, vegan, metformin"] --> lev{"B12 in<br/>the blood?"}
  lev -->|over 260 pmol/L| no1["Unlikely"]
  lev -->|148 to 260| more["Methylmalonic acid or<br/>homocysteine"]
  lev -->|under 148| def["Deficiency"]
  more -->|raised| def
  def --> ner{"Nerve signs or<br/>severe anaemia?"}
  ner -->|yes| inj["Injections now; do not<br/>wait for more tests"]
  ner -->|no| tab["Tablet of<br/>1 mg a day"]
  inj --> fu["Blood count after 4–8 weeks;<br/>nerves need 6–12 months"]
  tab --> fu
  fu --> cause["Cause stays (stomach surgery, vegan,<br/>gastritis): go on for life"]
```

Point at a box to see the recommendation behind it.

Who to test, and not waiting, are general knowledge. Folic acid alone can hide the deficiency while nerves get worse.
