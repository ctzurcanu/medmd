---
title: 'Cough in adults: the questions'
license: cc-by-nc-4.0
diagram:
  summary: 'How long, what comes up, what triggers it?'
  topic: Lungs and breathing
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cough' }]
  specialties: [Pulmonology, General practice]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    flag_: [es-cough-2023/flag, dgp-cough-2025/red]
    dur: [dgp-cough-2025/cls]
    spu: [es-cough-2023/char, dgp-cough-2025/spu]
    trig_: [es-cough-2023/trig]
    up_: [es-cough-2023/up]
    med: [dgp-cough-2025/ace]
    life_: [es-cough-2023/life]
    xr: [dgp-cough-2025/basic]
    start: none
    now: none
    cold: none
    after_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cough in adults: the questions' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cough"] --> flag_{"Blood, high fever, breathless, weight loss,<br/>hoarse, smoker over 45 with a new cough?"}
  flag_ -->|yes| now["X-ray and<br/>doctor now"]
  flag_ -->|no| dur{"Longer than<br/>8 weeks?"}
  dur -->|"no, up to 3 weeks"| cold["Mostly a cold: no tests,<br/>no antibiotic"]
  dur -->|3 to 8 weeks| after_["Infection before? Whooping<br/>cough, pollen?"]
  dur -->|yes| spu["Dry or phlegm? What colour,<br/>how much? An urge to cough?"]
  spu --> trig_["Cold air, scents, dust at work,<br/>night, lying, eating?"]
  trig_ --> up_["Blocked nose, wheeze,<br/>heartburn, choking?"]
  up_ --> med["Tablets for blood pressure<br/>ending in “-pril”?"]
  med --> life_["Sleep, work, leaking urine:<br/>how much does it disturb?"]
  life_ --> xr["Chest X-ray and<br/>breathing test"]
  click cold "/diagrams/cough-adults"
  click flag_ "/diagrams/tuberculosis-history"
```

Point at a box to see the recommendation behind it.

Examples of triggers, the ending “-pril” and leaking urine are general knowledge.
