---
title: 'Which medicines do you take?'
license: cc-by-nc-4.0
diagram:
  summary: 'Best possible medication history: all of them, from two sources.'
  topic: Emergencies and surgery
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medication reconciliation' }, { name: 'Polypharmacy' }]
  specialties: [Pharmacy, General practice]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: [be-bpmh-2022/def]
    list: [be-bpmh-2022/def]
    form: [be-bpmh-2022/forms]
    need: [be-bpmh-2022/acute]
    otc: [be-bpmh-2022/def]
    take: [be-bpmh-2022/adh, be-bpmh-2022/home]
    diff: [be-bpmh-2022/def]
    clar: [be-bpmh-2022/def]
    allg: [be-bpmh-2022/all]
    ask: [be-bpmh-2022/q]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Which medicines do you take?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Ask to see the boxes,<br/>the list, the bag"] --> list["For each: name, dose,<br/>how often, since when"]
  list --> form["Also drops, inhalers, patches,<br/>creams, injections?"]
  form --> need["Only when needed: for pain,<br/>sleep, stomach?"]
  need --> otc["Without prescription: herbs,<br/>vitamins, from friends?"]
  otc --> take["Who prepares them? How many<br/>were missed last week?"]
  take --> allg["Allergies and<br/>side effects"]
  allg --> diff{"Same as pharmacy or<br/>doctor's list?"}
  diff -->|no| clar["Clarify each<br/>difference"]
  diff -->|yes| ask["What would you like to know<br/>about your medicines?"]
  clar --> ask
```

Point at a box to see the recommendation behind it.

The wording of the questions is general knowledge.
