---
title: 'Suicide risk: how urgent is it?'
license: us-public-domain
diagram:
  summary: 'Levels of acute risk and what each needs.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Suicide risk' }]
  specialties: [Psychiatry, Emergency medicine, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [va-suicide-2024/tool, va-suicide-2024/ass]
    int: [va-suicide-2024/hi, va-suicide-2024/mid]
    hi: [va-suicide-2024/hi]
    safe: [va-suicide-2024/mid, va-suicide-2024/low]
    mid: [va-suicide-2024/mid]
    low: [va-suicide-2024/low]
    all: [va-suicide-2024/mean]
    aft: [va-suicide-2024/cbt, va-suicide-2024/card]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suicide risk: how urgent is it?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suicidal thoughts or behaviour:<br/>ask openly and assess"] --> int{"Intent, or cannot<br/>stay safe alone?"}
  int -->|yes| hi["High risk: do not leave alone;<br/>usually hospital"]
  int -->|no| safe{"Thoughts of suicide<br/>that raise concern?"}
  safe -->|yes| mid["Intermediate: safety plan and<br/>frequent contact, or hospital"]
  safe -->|no intent, no plan| low["Low: treat the causes;<br/>reassess"]
  hi --> all["Make firearms, medicines and<br/>other means hard to reach"]
  mid --> all
  low --> all
  all --> aft["Therapy for suicide prevention;<br/>stay in touch"]
```

Point at a box to see the recommendation behind it.

If you are thinking about suicide yourself, contact your local emergency number or a crisis line now; [findahelpline.com](https://findahelpline.com/) lists lines by country. The levels come from an example table in the guideline, which found too little evidence to prefer one method.
