---
title: 'Is it coeliac disease?'
license: cc-by-nc-3.0
diagram:
  summary: 'Blood test, biopsy and when HLA typing helps.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Coeliac disease' }]
  specialties: [Gastroenterology, General practice]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    eat: [bsg-coeliac-2014/hla]
    hla: [bsg-coeliac-2014/hla]
    out: [bsg-coeliac-2014/hla]
    chal: [bsg-coeliac-2014/glu]
    ser: [bsg-coeliac-2014/glu]
    bx: [bsg-coeliac-2014/glu, bsg-coeliac-2014/bx]
    maybe: [bsg-coeliac-2014/neg]
    less: none
    yes: [bsg-coeliac-2014/gfd]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Is it coeliac disease?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: duodenum, label: Duodenum, latin: 'duodenum', select: ['ZA:Duodenum'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:bx', to: duodenum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected coeliac<br/>disease"] --> eat{"Eating<br/>gluten?"}
  eat -->|no| hla{"HLA DQ2 or<br/>DQ8?"}
  hla -->|no| out["Coeliac disease<br/>ruled out"]
  hla -->|yes| chal["Test while eating<br/>gluten"]
  eat -->|yes| ser{"Coeliac antibodies<br/>positive?"}
  chal --> ser
  ser -->|yes| bx["Duodenal biopsy, at<br/>least 4 samples"]
  ser -->|no| maybe{"Malabsorption or<br/>family history?"}
  maybe -->|yes| bx
  maybe -->|no| less["Look for<br/>other causes"]
  bx -->|typical damage| yes["Gluten-free diet"]
```

Point at a box to see the recommendation behind it.

From the 2014 guideline, which asks for a biopsy in all adults. Newer guidance may differ. Next: [living with coeliac disease](../coeliac-follow-up/).
