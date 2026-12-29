---
title: 'New trouble: can it be a medicine?'
license: cc-by-4.0
diagram:
  summary: 'Match the symptom with the box.'
  topic: Mental health and substance use
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Drug-related side effects and adverse reactions' }]
  specialties: [General practice, Geriatrics, Pharmacy]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    dizzy: [it-deprescribe-2023/bp]
    sleepy: [it-deprescribe-2023/benzo]
    gut: [it-deprescribe-2023/nsaid]
    stool: [it-deprescribe-2023/opi]
    low_: [it-deprescribe-2023/dm]
    weight_: [it-deprescribe-2023/psy]
    one: [it-deprescribe-2023/taper]
    start: none
    which: none
    now_: none
    hosp: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'New trouble: can it be a medicine?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["New symptom: what was started<br/>or changed in the last weeks?"] --> which{"Which<br/>symptom?"}
  which -->|"dizzy, falls, faints"| dizzy["Blood pressure medicines, diuretics;<br/>sleeping pills"]
  which -->|"sleepy, confused"| sleepy["Sleeping pills, opioids,<br/>antipsychotics"]
  which -->|"black stool, less urine"| gut["NSAID painkiller,<br/>blood thinner"]
  which -->|constipation| stool["Opioids"]
  which -->|"shaky, sweating"| low_["Diabetes medicine:<br/>measure sugar now"]
  which -->|"weight, movements"| weight_["Antipsychotics"]
  dizzy --> one
  sleepy --> one
  stool --> one
  weight_ --> one["Do not stop alone: reduce with the<br/>doctor, one at a time, and watch"]
  low_ --> now_["Treat first, then<br/>change the dose"]
  gut --> hosp["Emergency<br/>today"]
  click dizzy "/diagrams/falls-questions"
  click sleepy "/diagrams/confusion-history"
```

Point at a box to see the recommendation behind it.

Asking what was started lately, treating low sugar first and same-day care for black stool are general knowledge.
