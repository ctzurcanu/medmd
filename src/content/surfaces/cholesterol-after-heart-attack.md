---
title: 'Cholesterol after a heart attack or stroke'
license: us-public-domain
diagram:
  summary: 'How strong the treatment should be.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'High cholesterol' }, { name: 'Coronary heart disease' }, { name: 'Stroke' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-lipids-2025/med, va-lipids-2025/reh]
    very: [va-lipids-2025/def]
    std: [va-lipids-2025/sec]
    hi: [va-lipids-2025/very]
    tg: [va-lipids-2025/tg]
    ico: [va-lipids-2025/tg]
    go: [va-lipids-2025/low]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cholesterol after a heart attack or stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Heart attack, stroke or other<br/>artery disease"] --> very{"Event within 12 months or on<br/>treatment, or LDL still<br/>70 mg/dl or more?"}
  very -->|no| std["High-intensity statin, or moderate<br/>statin with ezetimibe"]
  very -->|yes| hi["Strongest tolerated statin with<br/>ezetimibe, PCSK9 inhibitor<br/>or both"]
  std --> tg{"Triglycerides 150 mg/dl<br/>or more?"}
  hi --> tg
  tg -->|yes| ico["Consider<br/>icosapent ethyl"]
  tg -->|no| go["Continue, even with<br/>very low LDL"]
```

Point at a box to see the recommendation behind it.

An LDL of 70 mg/dl is 1.8 mmol/l; triglycerides of 150 mg/dl are 1.7 mmol/l. High-intensity means atorvastatin 40–80 mg or rosuvastatin 20–40 mg. Before any event see [statins for prevention](../statin-primary-prevention/).
