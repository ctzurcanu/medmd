---
title: 'Diverticulitis in older people'
license: cc-by-4.0
diagram:
  summary: 'What the CT scan shows decides between no antibiotics, antibiotics, drainage and surgery.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diverticulitis, colonic' }]
  specialties: [Surgery, Emergency medicine, Geriatrics, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Older adults]
  boxes:
    start: none
    ct: [wses-diverticulitis-2022/2.1, wses-diverticulitis-2022/2.2]
    stage: [wses-diverticulitis-2022/3.1, wses-diverticulitis-2022/4.1, wses-diverticulitis-2022/5.1, wses-diverticulitis-2022/6.1, wses-diverticulitis-2022/7.2]
    none: [wses-diverticulitis-2022/3.1]
    ab: [wses-diverticulitis-2022/4.1]
    size: [wses-diverticulitis-2022/5.1, wses-diverticulitis-2022/5.2]
    absc: [wses-diverticulitis-2022/5.1]
    drain: [wses-diverticulitis-2022/5.2]
    surg: [wses-diverticulitis-2022/6.1, wses-diverticulitis-2022/7.2]
    days: [wses-diverticulitis-2022/15.1]
    colon: [wses-diverticulitis-2022/9.1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diverticulitis in older people' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sigmoid, label: Sigmoid colon, latin: 'colon sigmoideum', select: ['ZA:Sigmoid colon'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:ct', to: sigmoid, type: shown-on-body }
  - { from: 'box:drain', to: sigmoid, type: shown-on-body }
  - { from: 'box:surg', to: sigmoid, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Older person, suspected<br/>left-sided diverticulitis"] --> ct["CT scan with<br/>contrast"]
  ct --> stage{"What does<br/>it show?"}
  stage -->|uncomplicated| none["No antibiotics, if immune system<br/>normal and no organ failure"]
  stage -->|bubbles or little fluid nearby| ab["Antibiotics"]
  stage -->|abscess| size{"Larger<br/>than 4 cm?"}
  size -->|no| absc["Broad<br/>antibiotics"]
  size -->|yes| drain["Broad antibiotics<br/>and drainage"]
  stage -->|distant free air, or<br/>diffuse peritonitis| surg["Surgery"]
  surg --> days["Antibiotics for<br/>3 to 5 days"]
  none --> colon["Early evaluation<br/>of the colon"]
  ab --> colon
  absc --> colon
  drain --> colon
  days --> colon
```

Point at a box to see the recommendation behind it.

Without contrast because of kidney disease or allergy: ultrasound, MRI or plain CT. The advice against treatment without surgery is strong for peritonitis, conditional for distant free air alone.
