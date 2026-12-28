---
title: 'Trouble swallowing: what to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'Throat or gullet? Solids or also liquids?'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Deglutition disorders' }]
  specialties: [Gastroenterology, Otorhinolaryngology]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: [ueg-dysphagia-2025/hist]
    now: [ueg-dysphagia-2025/imp]
    em: [ueg-dysphagia-2025/imp]
    where: [ueg-dysphagia-2025/or]
    thr: [ueg-dysphagia-2025/or]
    al: [cag-dysphagia-2018/alarm]
    urg: [cag-dysphagia-2018/alarm, cag-dysphagia-2018/endo]
    what: [ueg-dysphagia-2025/sol]
    sol: [ueg-dysphagia-2025/sol, ueg-dysphagia-2025/eoe]
    both: [cag-dysphagia-2018/mano]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Trouble swallowing: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:em', to: gullet, type: shown-on-body }
  - { from: 'box:sol', to: gullet, type: shown-on-body }
  - { from: 'box:both', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Food does not<br/>go down"] --> now{"Sudden, cannot swallow<br/>even saliva?"}
  now -->|yes| em["Food is stuck:<br/>emergency endoscopy"]
  now -->|no| where{"Cough, choking, wet voice, food<br/>through the nose while eating?"}
  where -->|yes| thr["Throat: swallowing test; look for<br/>stroke, Parkinson, muscle disease"]
  where -->|"no, it sticks in the chest"| al{"Weight loss, vomiting,<br/>anaemia, over 50?"}
  al -->|yes| urg["Endoscopy<br/>soon"]
  al -->|no| what{"Solids only, or<br/>also liquids?"}
  what -->|solids only| sol["Narrowing, or eosinophilic<br/>inflammation: endoscopy, biopsies"]
  what -->|both from the start| both["Movement disorder: endoscopy,<br/>then pressure measurement"]
```

Point at a box to see the recommendation behind it.

The diseases behind throat trouble and the meaning of "both from the start" are general knowledge.
