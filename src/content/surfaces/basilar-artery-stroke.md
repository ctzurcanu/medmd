---
title: 'Stroke from basilar artery occlusion'
license: cc-by-4.0
diagram:
  summary: 'Who has thrombectomy, and with what.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ischaemic stroke' }, { name: 'Basilar artery occlusion' }]
  specialties: [Neurology, Radiology, Emergency medicine]
  systems: [Nervous system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    time: [eso-basilar-2024/early, eso-basilar-2024/late]
    ind: none
    ext: [eso-basilar-2024/aspects]
    ind2: [eso-basilar-2024/aspects]
    sev: [eso-basilar-2024/sev, eso-basilar-2024/mild]
    med: [eso-basilar-2024/mild]
    ivt: [eso-basilar-2024/ivt]
    both: [eso-basilar-2024/ivt]
    evt: [eso-basilar-2024/sev, eso-basilar-2024/early, eso-basilar-2024/late]
    tech: [eso-basilar-2024/asp]
    comp: [eso-basilar-2024/addon]
    add: [eso-basilar-2024/addon]
    care: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stroke from basilar artery occlusion' }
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
  start["Basilar artery<br/>occlusion"] --> time{"Within 24 hours?"}
  time -->|no| ind["Individual<br/>decision"]
  time -->|yes| ext{"Extensive early<br/>changes on CT?"}
  ext -->|yes| ind2["Reperfusion advice does<br/>not cover this case"]
  ext -->|no| sev{"NIHSS 10<br/>or more?"}
  sev -->|no| med["Best medical<br/>treatment only"]
  sev -->|yes| ivt{"Thrombolysis<br/>contraindicated?"}
  ivt -->|no| both["Thrombolysis and<br/>thrombectomy"]
  ivt -->|yes| evt["Thrombectomy"]
  both --> tech["Direct aspiration first"]
  evt --> tech
  tech --> comp{"Complicated, and no<br/>thrombolysis given?"}
  comp -->|yes| add["Consider added<br/>antithrombotic treatment"]
  comp -->|no| care["Stroke unit care"]
```

Point at a box to see the recommendation behind it.

All these are suggestions: the evidence is limited. The guideline does not decide for patients beyond 24 hours, so that box has no recommendation behind it.
