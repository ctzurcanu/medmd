---
title: 'Chest pain: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Pressure, tightness, heaviness: the heart until proved otherwise.'
  topic: Heart and circulation
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Chest pain' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [sirm-sic-2025/def]
    ecg: none
    how: [sirm-sic-2025/desc]
    heart: [sirm-sic-2025/acs]
    new: [sirm-sic-2025/stable]
    emer: [sirm-sic-2025/acs]
    stab: [sirm-sic-2025/stable]
    oth: [sirm-sic-2025/non]
    lung: [sirm-sic-2025/pe, sirm-sic-2025/non]
    risk: [sirm-sic-2025/risk]
    gul: [sirm-sic-2025/non]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chest pain: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:emer', to: heart, type: shown-on-body }
  - { from: 'box:stab', to: heart, type: shown-on-body }
  - { from: 'box:lung', to: lungs, type: shown-on-body }
  - { from: 'box:gul', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chest pain, new or<br/>not as before"] --> ecg["ECG within minutes;<br/>ask at the same time"]
  ecg --> how["Since when, how long, where, does it spread,<br/>what eases, what makes it worse?"]
  how --> heart{"Pressure, tightness,<br/>heaviness, burning?"}
  heart -->|yes| new{"New, at rest, stronger<br/>or longer than before?"}
  new -->|yes| emer["Acute coronary syndrome<br/>until proved otherwise"]
  new -->|"no, always on effort or stress"| stab["Stable: plan tests<br/>of the heart"]
  heart -->|no| oth{"What else<br/>fits?"}
  oth -->|"breath, leg swollen, long rest"| lung["Embolism, pneumonia, air around the lung;<br/>embolism can be mild"]
  oth -->|"with meals, lying, pressing hurts"| gul["Gullet, muscles<br/>or ribs"]
  how --> risk["Also: smoking, diabetes, pressure, cholesterol,<br/>family, earlier heart tests"]
```

Point at a box to see the recommendation behind it.

The ECG within minutes, the signs of embolism and the risk factors by name are general knowledge. Sudden tearing pain into the back: think of the aorta.
