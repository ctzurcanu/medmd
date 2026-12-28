---
title: 'History in an emergency: SAMPLE'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Six questions while help is already under way.'
  topic: Emergencies and surgery
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }, { name: 'Emergencies' }]
  specialties: [Emergency medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    first: none
    who: none
    s: [who-bec-2018/sample]
    a: [who-bec-2018/sample]
    m: [who-bec-2018/sample, who-bec-2018/med]
    p: [who-bec-2018/sample]
    l: [who-bec-2018/sample]
    e: [who-bec-2018/sample]
    again: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'History in an emergency: SAMPLE' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Acutely ill<br/>or injured"] --> first["Airway, breathing and circulation<br/>first; ask while you treat"]
  first --> who{"Can the person<br/>answer?"}
  who -->|no| again["Ask family, witnesses, ambulance;<br/>look for papers and medicines"]
  who -->|yes| s["S: signs and symptoms;<br/>when and how it began"]
  again --> s
  s --> a["A: allergies"]
  a --> m["M: medicines, new ones,<br/>and changes of dose"]
  m --> p["P: past illnesses, operations,<br/>pregnancy"]
  p --> l["L: last food<br/>and drink"]
  l --> e["E: events just before<br/>it happened"]
```

Point at a box to see the recommendation behind it.

Asking others and searching for papers are general knowledge.
