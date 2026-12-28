---
title: 'Allergic to a medicine? What to ask'
license: cc-by-2.5
diagram:
  summary: 'What happened, how soon, and what else was taken?'
  topic: Skin and allergy
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Drug hypersensitivity' }]
  specialties: [Allergology, Dermatology]
  systems: [Immune system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [dgaki-drug-2023/rec, dgaki-drug-2023/pen]
    what: none
    side: none
    when: [dgaki-drug-2023/line, dgaki-drug-2023/photo]
    imm: [dgaki-drug-2023/now]
    days: [dgaki-drug-2023/late]
    sev: [dgaki-drug-2023/sjs]
    never: [dgaki-drug-2023/sjs]
    test: [dgaki-drug-2023/test]
    pass: [dgaki-drug-2023/pass]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Allergic to a medicine? What to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Says: I am allergic to a medicine.<br/>Which one, when, for what?"] --> what{"What<br/>happened?"}
  what -->|"only stomach ache, loose stool"| side["Side effect,<br/>not an allergy"]
  what -->|"rash, swelling, breath, collapse"| when["How soon after which dose? Draw a time<br/>line; photos, letters, others taken"]
  when --> imm["Within 1 hour, up to 6: hives, swelling,<br/>breathing: immediate allergy"]
  when --> days["After 4–14 days: flat or raised<br/>red rash: late reaction"]
  when --> sev["Blisters, sore mouth or eyes,<br/>fever, organs: severe"]
  sev --> never["Never give<br/>it again"]
  imm --> test["Allergist: skin and blood tests,<br/>sometimes a test dose"]
  days --> test
  test --> pass["Allergy passport: what to avoid,<br/>and what is tolerated"]
  never --> pass
```

Point at a box to see the recommendation behind it.

Side effects against allergy and "never again" are general knowledge.
