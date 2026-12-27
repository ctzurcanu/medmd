---
title: 'High potassium on heart or kidney medicines'
license: cc-by-nc-4.0
diagram:
  summary: 'Keeping RAAS inhibitors going when potassium rises.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyperkalaemia' }, { name: 'Heart failure' }, { name: 'Chronic kidney disease' }]
  specialties: [Cardiology, Nephrology, General practice]
  systems: [Urinary system, Cardiovascular system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [hyperkalaemia-delphi-2022/mon]
    k: [hyperkalaemia-delphi-2022/keep]
    prev: [hyperkalaemia-delphi-2022/prev, hyperkalaemia-delphi-2022/avoid]
    sev: none
    acute: none
    meas: [hyperkalaemia-delphi-2022/keep, hyperkalaemia-delphi-2022/avoid, hyperkalaemia-delphi-2022/prev]
    ok: [hyperkalaemia-delphi-2022/nodown]
    bind: [hyperkalaemia-delphi-2022/binder, hyperkalaemia-delphi-2022/sps]
    ok2: [hyperkalaemia-delphi-2022/last]
    stop: [hyperkalaemia-delphi-2022/last]
    goal: [hyperkalaemia-delphi-2022/max, hyperkalaemia-delphi-2022/team]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'High potassium on heart or kidney medicines' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Heart failure or kidney disease on a<br/>RAAS inhibitor: check potassium"] --> k{"Potassium<br/>high?"}
  k -->|no| prev["No salt substitutes; avoid NSAIDs<br/>and herbal supplements"]
  k -->|yes| sev{"Severe, or ECG<br/>changes?"}
  sev -->|yes| acute["Emergency treatment,<br/>not covered here"]
  sev -->|no| meas["Keep the RAAS inhibitor;<br/>remove other causes"]
  meas --> ok{"Controlled?"}
  ok -->|no| bind["Add a novel<br/>potassium binder"]
  bind --> ok2{"Controlled?"}
  ok2 -->|no| stop["Reduce or stop only<br/>as a last resort"]
  ok -->|yes| goal["Aim at the full<br/>recommended dose"]
  ok2 -->|yes| goal
  prev --> goal
```

Point at a box to see the recommendation behind it.

RAAS inhibitors include ACE inhibitors, angiotensin receptor blockers and mineralocorticoid antagonists. This is an expert vote, not a full guideline, and it gives no potassium thresholds. Its percentages are the share who agreed.
