---
title: 'Before an anaesthetic: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Earlier ones, family, stairs, medicines, last meal.'
  topic: Emergencies and surgery
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Anesthesia' }, { name: 'Preoperative care' }]
  specialties: [Anaesthesia, Surgery]
  systems: [Cardiovascular system, Respiratory system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [safp-preop-2021/prev, safp-preop-2021/ponv]
    fam: [safp-preop-2021/fam]
    warn: [safp-preop-2021/fam]
    stair: [safp-preop-2021/met]
    heart: [safp-preop-2021/heart, safp-preop-2021/ref]
    drug: [safp-preop-2021/drug]
    air: [safp-preop-2021/air]
    meal: [safp-preop-2021/meal]
    cls: [safp-preop-2021/class]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before an anaesthetic: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:heart', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Earlier anaesthetics: any<br/>trouble, bad vomiting?"] --> fam{"In the family: high fever, death or<br/>long waking under anaesthesia?"}
  fam -->|yes| warn["Tell the anaesthetist now:<br/>other medicines are needed"]
  fam -->|no| stair{"Can you climb one flight of<br/>stairs without stopping?"}
  warn --> stair
  stair -->|no| heart["Why? Heart, lungs, joints: sort it<br/>out before; unstable: larger hospital"]
  stair -->|yes| drug["Allergies; blood thinners, diabetes tablets,<br/>steroids, herbs; tobacco, alcohol"]
  heart --> drug
  drug --> air["Snoring, loose teeth, beard,<br/>stiff neck, reflux?"]
  air --> meal["Last food and drink; pregnant?<br/>Clear fluids until 2 hours before"]
  meal --> cls["Risk class,<br/>then talk it over"]
  click meal "/diagrams/fasting-before-anaesthesia"
```

Point at a box to see the recommendation behind it.

The medicines by name, stiff neck, reflux and pregnancy are general knowledge.
