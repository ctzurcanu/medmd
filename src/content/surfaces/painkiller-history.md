---
title: 'Painkillers: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'What was tried, what it did, and what is feared.'
  topic: "Bones, joints and pain"
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Analgesics' }, { name: 'Pain' }]
  specialties: [General practice, Oncology, Palliative care, Pharmacy]
  systems: [Whole body]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    which: [issp-cancer-pain-2020/drug]
    how: [issp-cancer-pain-2020/drug]
    does: [issp-cancer-pain-2020/drug]
    end_: [issp-cancer-pain-2020/time]
    side_: [issp-cancer-pain-2020/drug]
    less: [issp-cancer-pain-2020/fear]
    talk: [issp-cancer-pain-2020/fear]
    other: none
    stop_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Painkillers: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  which["Which painkillers now and before?<br/>Bought without prescription too?"] --> how["Dose, how often, since when,<br/>who prescribed?"]
  how --> does{"How much<br/>does it help?"}
  does -->|"well, but wears off"| end_["Pain back before the next dose?<br/>Dose or interval may be wrong"]
  does -->|little| less{"Taken as<br/>prescribed?"}
  does -->|well| side_["Sleepy, sick,<br/>constipated?"]
  less -->|no| talk["Ask why: fear of addiction, of side<br/>effects, that it means the end?"]
  less -->|yes| other["Another kind of pain?<br/>Think of nerve pain"]
  end_ --> side_
  talk --> side_
  side_ --> stop_["Stopped one before?<br/>Which, and why?"]
  click other "/diagrams/cancer-pain-history"
```

Point at a box to see the recommendation behind it.

Written for pain with cancer; the same questions fit other lasting pain, which is general knowledge.
