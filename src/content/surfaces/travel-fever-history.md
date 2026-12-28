---
title: 'Fever after a journey: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Where, when, what did you do there?'
  topic: Infections
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Fever' }, { name: 'Travel medicine' }]
  specialties: [Infectious diseases, Emergency medicine]
  systems: [Immune system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [leuven-travel-2025/first]
    iso: [leuven-travel-2025/iso]
    room: [leuven-travel-2025/iso]
    where: [leuven-travel-2025/dates, leuven-travel-2025/vfr]
    mal: [leuven-travel-2025/mal]
    tst: [leuven-travel-2025/mal]
    did: [leuven-travel-2025/exp]
    prep: [leuven-travel-2025/prep]
    inc: [leuven-travel-2025/short, leuven-travel-2025/soon]
    sh: [leuven-travel-2025/short]
    lg: none
    home: [leuven-travel-2025/home]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever after a journey: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fever and a<br/>journey"] --> iso{"Region with haemorrhagic fever<br/>in the past 21 days?"}
  iso -->|yes| room["Separate room, protection,<br/>call the specialist"]
  iso -->|no| where["Countries, town or country, dates of<br/>leaving and return, visiting family?"]
  where --> mal{"Malaria<br/>area?"}
  mal -->|yes| tst["Malaria test now, repeat<br/>if negative"]
  mal -->|no| did
  tst --> did["Fresh water, insects, animals, raw food,<br/>sex, needles, sick people?"]
  did --> prep["Vaccines; malaria tablets really<br/>taken; nets, repellent"]
  prep --> inc{"First signs how long<br/>after exposure?"}
  inc -->|under 14 days| sh["Malaria, dengue, typhoid,<br/>leptospirosis"]
  inc -->|longer| lg["Malaria still, tuberculosis,<br/>hepatitis, amoebic abscess"]
  sh --> home["And the usual ones: flu,<br/>pneumonia, urine"]
  lg --> home
  click room "/diagrams/haemorrhagic-fever-risk"
```

Point at a box to see the recommendation behind it.

The 21 days, repeating the malaria test, needles, and the illnesses with a long delay are general knowledge.
