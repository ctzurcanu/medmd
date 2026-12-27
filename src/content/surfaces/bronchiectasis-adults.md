---
title: 'Bronchiectasis in adults'
license: cc-by-4.0
diagram:
  summary: 'Airway clearance for everyone, long-term antibiotics for some.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bronchiectasis' }]
  specialties: [Respiratory medicine, General practice, Physiotherapy]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [ers-bronchiectasis-2025/test]
    act: [ers-bronchiectasis-2025/act, ers-bronchiectasis-2025/noics]
    a: none
    muc: [ers-bronchiectasis-2025/muc]
    br: [ers-bronchiectasis-2025/reha]
    reha: [ers-bronchiectasis-2025/reha]
    new: [ers-bronchiectasis-2025/erad]
    erad: [ers-bronchiectasis-2025/erad]
    ex: [ers-bronchiectasis-2025/mac, ers-bronchiectasis-2025/inh]
    germ: [ers-bronchiectasis-2025/mac, ers-bronchiectasis-2025/inh]
    mac: [ers-bronchiectasis-2025/mac, ers-bronchiectasis-2025/noabx]
    inh: [ers-bronchiectasis-2025/inh]
    rev: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bronchiectasis in adults' }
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
  start["Bronchiectasis confirmed on CT:<br/>find the cause, culture sputum"] --> act["Teach airway clearance;<br/>no inhaled steroid without<br/>asthma or COPD"]
  act --> a{"Sputum still<br/>a problem?"}
  a -->|yes| muc["Add mucoactive<br/>treatment"]
  act --> br{"Breathless?"}
  br -->|yes| reha["Pulmonary<br/>rehabilitation"]
  start --> new{"Pseudomonas<br/>newly found?"}
  new -->|yes| erad["Offer eradication, with<br/>a specialist"]
  act --> ex{"High risk of<br/>exacerbations?"}
  ex -->|no| rev["Regular review"]
  ex -->|yes| germ{"Chronic<br/>Pseudomonas?"}
  germ -->|no| mac["Long-term macrolide"]
  germ -->|yes| inh["Long-term inhaled antibiotic;<br/>macrolide also possible"]
```

Point at a box to see the recommendation behind it.

Drawn from a summary for primary care, not from the full guideline. Specialists choose long-term antibiotics.
