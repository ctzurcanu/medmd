---
title: 'Bone infection in children'
license: cc-by-4.0
diagram:
  summary: 'Fever and a limb that is not used.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Osteomyelitis' }]
  specialties: [Paediatrics, Orthopaedics, Infectious diseases]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    test: [it-aho-2021/bc, it-aho-2021/x, it-aho-2021/mri]
    sick: none
    surg: none
    age: [it-aho-2021/young]
    inf: [it-aho-2021/young]
    iv: none
    bet: [it-aho-2021/mon, it-aho-2021/oral]
    oral: [it-aho-2021/oral]
    again: [it-aho-2021/mri]
    stop: [it-aho-2021/dur]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bone infection in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:start', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever, pain at one place in a bone,<br/>limp or arm not moved"] --> test["CRP, blood cultures, X-ray;<br/>MRI as soon as possible"]
  test --> sick{"Abscess, joint with pus<br/>or very ill?"}
  sick -->|yes| surg["Surgeon now, and<br/>antibiotic"]
  sick -->|no| age{"Under<br/>3 months?"}
  age -->|yes| inf["Two antibiotics into a vein<br/>for about 4 weeks"]
  age -->|no| iv["Antibiotic into a vein against<br/>staphylococci, such as cefazolin"]
  iv --> bet{"Better after 2–4 days,<br/>CRP falling?"}
  bet -->|yes| oral["Change to<br/>syrup or tablets"]
  bet -->|no| again["MRI again; surgeon;<br/>other antibiotic"]
  oral --> stop["Stop after another<br/>3–5 weeks"]
```

Point at a box to see the recommendation behind it.

The first signs, the surgeon box and cefazolin as the first medicine are general knowledge or simplified. Resistant staphylococci need another choice.
