---
title: "Helping children with speech, reading and schoolwork"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which teaching approaches fit different developmental disorders?"
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Developmental speech disorders" }, { name: "Intellectual disability" }, { name: "Developmental learning disorders" }]
  specialties: [Paediatrics, Speech and language therapy]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [who-mhgap-2023/CAMH3.4, who-mhgap-2023/CAMH3.5, who-mhgap-2023/CAMH3.9]
    speech: [who-mhgap-2023/CAMH3.5]
    goal: [who-mhgap-2023/CAMH3.5-speech]
    sounds: [who-mhgap-2023/CAMH3.5-speech]
    stutter: [who-mhgap-2023/CAMH3.5-speech]
    read_: [who-mhgap-2023/CAMH3.4]
    letters: [who-mhgap-2023/CAMH3.4-reading]
    teach: [who-mhgap-2023/CAMH3.9]
    examples: [who-mhgap-2023/CAMH3.9-school]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Helping children with speech, reading and schoolwork" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Which developmental conditions<br/>affect the child?"}
  start -->|speech disorder| speech["Consider early, direct teaching<br/>of communication skills"]
  speech --> goal{"Which skill?"}
  goal -->|speech sounds| sounds["Practise hearing differences<br/>and making the sounds"]
  goal -->|fluency| stutter["For stuttering, a speech therapist<br/>can coach parents"]
  start -->|intellectual disability| read_["Offer early reading instruction"]
  read_ --> letters["Link letters to sounds and<br/>practise working out words"]
  start -->|learning disorder| teach["Consider specialised teaching<br/>for reading comprehension,<br/>writing or maths"]
  teach --> examples["Use visual examples, adapted texts<br/>or learning with peers"]
```

Point at a box to see its supporting recommendation.

Some children need support in more than one area. WHO found little research on these speech interventions in older children.
