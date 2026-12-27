---
title: 'Suddenly confused or drowsy adult'
license: cc-by-4.0
diagram:
  summary: 'Severe encephalopathy: causes that cannot wait.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Encephalopathy' }]
  specialties: [Emergency medicine, Intensive care, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    sug: none
    fix: none
    foc: [srlf-enc-2025/img]
    ct: [srlf-enc-2025/img]
    fev: [srlf-enc-2025/lp]
    lp: [srlf-enc-2025/lp, srlf-enc-2025/pcr]
    lab: none
    found: none
    tr: [srlf-enc-2025/benzo]
    eeg: [srlf-enc-2025/eeg, srlf-enc-2025/img]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suddenly confused or drowsy adult' }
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
  start["Confused, drowsy or restless since hours<br/>or days: airway, oxygen, pressure"] --> sug{"Glucose, sodium, oxygen,<br/>opioid, alcohol?"}
  sug -->|yes| fix["Correct now; thiamine<br/>before glucose"]
  sug -->|no| foc{"Weak on one side, fall,<br/>or coma?"}
  foc -->|yes| ct["CT with vessels<br/>now"]
  foc -->|no| fev{"Fever, stiff neck, rash<br/>or weak immunity?"}
  fev -->|yes| lp["Antibiotic and aciclovir now;<br/>lumbar puncture"]
  fev -->|no| lab["Liver, kidneys, ammonia, thyroid,<br/>infection, all medicines"]
  lab --> found{"Cause<br/>found?"}
  found -->|yes| tr["Treat; calm room, no<br/>benzodiazepines if possible"]
  found -->|no| eeg["EEG for hidden seizures;<br/>MRI; lumbar puncture"]
```

Point at a box to see the recommendation behind it.

The first two steps, treating before the puncture and the blood tests are general knowledge. Exception: benzodiazepines do help with seizures and alcohol withdrawal.
