---
title: 'Reflux in babies and children'
license: cc-by-4.0
diagram:
  summary: 'Mostly harmless in babies; when to refer.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gastro-oesophageal reflux disease' }]
  specialties: [Paediatrics, General practice]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: none
    al: [sip-ger-2025/alarm, sip-ger-2025/risk]
    calm: [sip-ger-2025/inf]
    spec: [sip-ger-2025/dx]
    heart: [sip-ger-2025/ppi]
    ok: [sip-ger-2025/ppi]
    done: [sip-ger-2025/ppi]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Reflux in babies and children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:start', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Baby in the<br/>first year?"} -->|yes| al{"Poor growth, blood, trouble feeding<br/>or swallowing?"}
  start -->|no| heart{"Heartburn or<br/>upper belly pain?"}
  al -->|no| calm["Reassure: often gone by<br/>12 to 14 months"]
  al -->|yes| spec["Paediatric gastroenterologist:<br/>endoscopy or<br/>pH-impedance"]
  heart -->|yes| ok{"Better with a trial of a<br/>proton pump inhibitor?"}
  heart -->|no, repeated vomiting| spec
  ok -->|yes| done["Reflux disease<br/>likely"]
  ok -->|no| spec
```

Point at a box to see the recommendation behind it.

Children with neurological impairment, prematurity, cystic fibrosis or malformations are at higher risk. Reflux tests are not routine in asthma.
