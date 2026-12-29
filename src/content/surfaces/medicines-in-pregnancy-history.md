---
title: 'Pregnant: what are you taking?'
license: cc-by-4.0
diagram:
  summary: 'One open question finds only a quarter.'
  topic: Pregnancy and newborn
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Pregnancy' }, { name: 'Medication reconciliation' }]
  specialties: [Obstetrics, General practice, Pharmacy]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Pregnant women]
  boxes:
    open_: [swiss-obs-2016/struct]
    why: [swiss-obs-2016/prompt]
    pharm: [swiss-obs-2016/ref]
    daily: none
    form: none
    shop: none
    risky: none
    spec: none
    list_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pregnant: what are you taking?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  open_["Do not stop at: do you<br/>take any medicine?"] --> daily["Every day? Before pregnancy too?<br/>Stopped any since?"]
  daily --> why["Ask by reason: nausea, pain, heartburn,<br/>sleep, cold, allergy, constipation"]
  why --> form["Ask by form: creams, drops, sprays,<br/>patches, injections, suppositories"]
  form --> shop["Vitamins, iron, folic acid, herbs, teas,<br/>from friends or internet?"]
  shop --> pharm["Unsure? Ask the pharmacy or<br/>the doctor who prescribed"]
  pharm --> risky{"Epilepsy, acne, clotting or mood<br/>medicine, NSAID?"}
  risky -->|yes| spec["Do not stop suddenly:<br/>expert advice today"]
  risky -->|no| list_["Write the list; go through it<br/>again at each visit"]
  click daily "/diagrams/medicines-history"
```

Point at a box to see the recommendation behind it.

The examples of reasons, forms and risky medicines are general knowledge.
