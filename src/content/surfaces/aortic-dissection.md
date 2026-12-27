---
title: 'Tear in the aorta (dissection)'
license: cc-by-4.0
diagram:
  summary: 'Sudden tearing pain in chest or back.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Aortic dissection' }]
  specialties: [Vascular surgery, Emergency medicine, Cardiology]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [de-aortab-2022/ct]
    bp: [de-aortab-2022/bp, de-aortab-2022/beta]
    type: [de-aortab-2022/a]
    a: [de-aortab-2022/a]
    comp: [de-aortab-2022/comp]
    tevar: [de-aortab-2022/comp]
    med: [de-aortab-2022/un]
    fu: [de-aortab-2022/fu, de-aortab-2022/long]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tear in the aorta (dissection)' }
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
  start["Sudden tearing pain in chest or back,<br/>pulses differ: CT now"] --> bp["Pain relief; esmolol: heart rate under 60,<br/>systolic pressure 100–120"]
  bp --> type{"Is the rising<br/>aorta torn?"}
  type -->|"yes: type A"| a["Open heart surgery<br/>now"]
  type -->|"no: type B"| comp{"Organ or leg without blood,<br/>bleeding, pain that stays?"}
  comp -->|yes| tevar["Stent graft through<br/>the groin"]
  comp -->|no| med["Tablets for<br/>blood pressure"]
  a --> fu["Pictures after 30 days, 3, 6, 12 months,<br/>then yearly; pressure under 130/80"]
  tevar --> fu
  med --> fu
```

Point at a box to see the recommendation behind it.

Do not give clot-dissolving medicine or blood thinners before this is excluded (general knowledge). In shock from bleeding the pressure needs care, not beta blockers.
