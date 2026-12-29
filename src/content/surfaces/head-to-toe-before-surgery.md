---
title: 'From head to toe before an anaesthetic'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'One question for each part of the body.'
  topic: Emergencies and surgery
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Preoperative care' }, { name: 'Medical history taking' }]
  specialties: [Anaesthesia, Surgery]
  systems: [Whole body]
  stages: [Screening]
  patients: [Adults]
  boxes:
    now_: [ija-preop-2023/gen]
    neck_: [ija-preop-2023/neck]
    lung_: [ija-preop-2023/lung]
    heart_: [ija-preop-2023/heart]
    gut_: [ija-preop-2023/gut]
    blood_: [ija-preop-2023/blood]
    pain_: [ija-preop-2023/pain]
    herb: [ija-preop-2023/med]
    wait: [ija-preop-2023/gen]
    last: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'From head to toe before an anaesthetic' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:neck_', to: spine, type: shown-on-body }
  - { from: 'box:lung_', to: lungs, type: shown-on-body }
  - { from: 'box:heart_', to: heart, type: shown-on-body }
  - { from: 'box:gut_', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  now_{"Fever, cough or infection<br/>in the last weeks?"} -->|yes| wait["Can the operation<br/>wait? Ask"]
  now_ -->|no| neck_["Neck, jaw, teeth: stiff, loose,<br/>pain on bending back?"]
  wait --> neck_
  neck_ --> lung_["Lungs: inhaler, oxygen, smoking,<br/>snoring, ever on a ventilator?"]
  lung_ --> heart_["Heart: attack, stent, uneven beat,<br/>pacemaker?"]
  heart_ --> gut_["Stomach: heartburn,<br/>food coming up?"]
  gut_ --> blood_["Blood: bruises, bleeding,<br/>clots, thinners?"]
  blood_ --> pain_["Pain: how much, which<br/>painkillers, what dose?"]
  pain_ --> herb["Herbs, cannabis, alcohol,<br/>other drugs?"]
  herb --> last["Earlier anaesthetics<br/>in you and the family"]
  click last "/diagrams/earlier-anaesthesia-problems"
  click blood_ "/diagrams/bleeding-history"
  click lung_ "/diagrams/snoring-sleepy-history"
```

Point at a box to see the recommendation behind it.

Teeth, jaw and cannabis are examples from general knowledge.
