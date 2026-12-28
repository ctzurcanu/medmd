---
title: 'Skin problem: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Three questions, then look, then the rest.'
  topic: Skin and allergy
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Skin diseases' }]
  specialties: [Dermatology, General practice]
  systems: [Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [jddg-skin-2026/three]
    em: none
    now: none
    look: [jddg-skin-2026/look, jddg-skin-2026/desc]
    diff: [jddg-skin-2026/diff]
    more: [jddg-skin-2026/more]
    work: [jddg-skin-2026/more]
    fin: [jddg-skin-2026/diff]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Skin problem: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Since when? What do you feel?<br/>What have you put on it?"] --> em{"Fever, blisters, sore mouth,<br/>swollen face?"}
  em -->|yes| now["Emergency"]
  em -->|no| look["Look at the whole skin: place,<br/>pattern, shape, kind of spot"]
  look --> diff["Which diseases<br/>would fit?"]
  diff --> more["Now ask what separates them: medicines,<br/>contacts, travel, family, allergies"]
  more --> work["Rash on the hands: work,<br/>hobbies, gloves, soaps"]
  work --> fin["Test what<br/>is left"]
```

Point at a box to see the recommendation behind it.

The emergency signs and the examples of further questions are general knowledge.
