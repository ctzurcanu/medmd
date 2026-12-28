---
title: 'A child coughs: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'How long, how does it sound, what about sleep?'
  topic: Lungs and breathing
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cough' }]
  specialties: [Paediatrics, Pulmonology]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: [in-cough-2025/hist]
    now: none
    hosp: none
    age: [in-cough-2025/nb]
    new_: [in-cough-2025/nb]
    dur: [in-cough-2025/dur]
    cold: [in-cough-2025/none, in-cough-2025/col]
    kind: [in-cough-2025/wet]
    wet_: [in-cough-2025/long]
    dry_: [in-cough-2025/dry, in-cough-2025/whz]
    hab: [in-cough-2025/habit]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A child coughs: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:wet_', to: lungs, type: shown-on-body }
  - { from: 'box:dry_', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cough: since when,<br/>and how is the child?"] --> now{"Choked on something, breathes fast,<br/>blue, does not drink?"}
  now -->|yes| hosp["Hospital<br/>now"]
  now -->|no| age{"Newborn?"}
  age -->|yes| new_["Heart, malformation,<br/>reflux: refer"]
  age -->|no| dur{"Over<br/>4 weeks?"}
  dur -->|no| cold["Cold or bronchitis: no X-ray, no blood test;<br/>yellow sputum does not mean bacteria"]
  dur -->|yes| kind{"What kind?"}
  kind -->|"wet, every day"| wet_["Lung specialist: chronic infection,<br/>bronchiectasis"]
  kind -->|"dry, at night, on running"| dry_["Asthma, allergy,<br/>smoke at home"]
  kind -->|"all day, never asleep"| hab["Habit<br/>cough"]
```

Point at a box to see the recommendation behind it.

The emergency signs and cough at night or on running as signs of asthma are general knowledge. Ask also about tuberculosis and vaccines.
