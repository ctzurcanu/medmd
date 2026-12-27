---
title: 'Indigestion: test, treat or refer'
license: cc-by-nc-4.0
diagram:
  summary: 'Who needs endoscopy, and what to do for everyone else.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Functional dyspepsia' }]
  specialties: [General practice, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-dyspepsia-2022/def]
    alarm: [bsg-dyspepsia-2022/urg, bsg-dyspepsia-2022/ct]
    urg: [bsg-dyspepsia-2022/urg, bsg-dyspepsia-2022/ct]
    semi: [bsg-dyspepsia-2022/non]
    hp: [bsg-dyspepsia-2022/hp]
    erad: [bsg-dyspepsia-2022/hp]
    ppi: [bsg-dyspepsia-2022/ppi, bsg-dyspepsia-2022/ex]
    res: none
    fine: [bsg-dyspepsia-2022/ppi]
    tca: [bsg-dyspepsia-2022/tca, bsg-dyspepsia-2022/psy]
    ref: [bsg-dyspepsia-2022/ref, bsg-dyspepsia-2022/no]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Indigestion: test, treat or refer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Upper abdominal pain, burning<br/>or early fullness"] --> alarm{"Alarm features?"}
  alarm -->|weight loss at 55 or older| urg["Urgent endoscopy; from 60<br/>also consider CT"]
  alarm -->|high platelets, vomiting,<br/>55 or older| semi["Consider non-urgent<br/>endoscopy"]
  alarm -->|none| hp{"Helicobacter<br/>pylori?"}
  hp -->|yes| erad["Eradicate"]
  hp -->|no| ppi["Acid suppression;<br/>exercise"]
  erad -->|still symptoms| ppi
  ppi --> res{"Better?"}
  res -->|yes| fine["Lowest dose<br/>that works"]
  res -->|no| tca["Tricyclic; psychological<br/>treatment may help"]
  tca -->|not enough| ref["Refer; no opioids<br/>and no surgery"]
```

Point at a box to see the recommendation behind it.

Urgent endoscopy is also for people over 40 from an area with more gastric cancer, or with a family history. See [Helicobacter pylori](../helicobacter-pylori/).
