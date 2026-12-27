---
title: 'Bleeding from a brain aneurysm'
license: cc-by-nc-4.0
diagram:
  summary: 'The worst headache of a life.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Subarachnoid haemorrhage' }]
  specialties: [Neurology, Neurosurgery, Emergency medicine]
  systems: [Nervous system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [korea-sah-2018/ct]
    see: [korea-sah-2018/ct]
    lp: [korea-sah-2018/ct]
    lpb: [korea-sah-2018/ct]
    other: none
    ang: [korea-sah-2018/ang]
    bp: [korea-sah-2018/bp, korea-sah-2018/nim]
    close: [korea-sah-2018/early]
    watch: [korea-sah-2018/nim]
    fam: [korea-sah-2018/fam]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bleeding from a brain aneurysm' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden worst headache, stiff neck,<br/>collapse: CT now"] --> see{"Blood on<br/>the CT?"}
  see -->|no| lp["Lumbar<br/>puncture"]
  lp --> lpb{"Blood<br/>there?"}
  lpb -->|no| other["Other causes<br/>of headache"]
  see -->|yes| ang["CT angiography to<br/>find the aneurysm"]
  lpb -->|yes| ang
  ang --> bp["Pressure under 160, mean above 90;<br/>nimodipine 60 mg every 4 hours"]
  bp --> close["Close with coils or a clip<br/>within 72 hours"]
  close --> watch["Watch 2 weeks: narrowed vessels,<br/>water on the brain"]
  watch --> fam["Two relatives affected:<br/>consider screening"]
```

Point at a box to see the recommendation behind it.

The two weeks are general knowledge.
