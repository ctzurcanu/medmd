---
title: 'Fatty liver: who has fibrosis?'
license: cc-by-nc-4.0
diagram:
  summary: 'A blood score first, then elastography.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fatty liver disease' }]
  specialties: [General practice, Hepatology, Gastroenterology]
  systems: [Digestive system, Endocrine system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [easl-masld-2024/who, easl-masld-2024/pop]
    fib4: [easl-masld-2024/fib4, easl-masld-2024/cut]
    low: [easl-masld-2024/co, easl-masld-2024/wt]
    mid: [easl-masld-2024/cut]
    ela: [easl-masld-2024/ela]
    refer: [easl-masld-2024/ela, easl-masld-2024/bx]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fatty liver: who has fibrosis?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Type 2 diabetes, or abdominal obesity<br/>+ a risk factor, or abnormal<br/>liver tests"] --> fib4{"FIB-4?"}
  fib4 -->|below 1.3| low["Advanced fibrosis unlikely: treat<br/>metabolic risks, repeat later"]
  fib4 -->|1.3 to 2.67| mid["Uncertain range"]
  fib4 -->|above 2.67| refer["Liver clinic: further tests,<br/>biopsy seldom needed"]
  mid --> ela{"Elastography suggests<br/>fibrosis?"}
  ela -->|no| low
  ela -->|yes| refer
```

Point at a box to see the recommendation behind it.

Above 65 years, 2.0 is used in place of 1.3. FIB-4 performs poorly below 35 years. Next: [treating fatty liver](../fatty-liver-treatment/).
