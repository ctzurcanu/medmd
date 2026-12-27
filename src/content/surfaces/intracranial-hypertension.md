---
title: 'Idiopathic intracranial hypertension'
license: cc-by-4.0
diagram:
  summary: 'Swollen optic discs: imaging, lumbar puncture and protecting sight.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Idiopathic intracranial hypertension' }]
  specialties: [Neurology, Ophthalmology, Emergency medicine]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [iih-2018/pap, iih-2018/fbc]
    img: [iih-2018/mri]
    abn: [iih-2018/mri]
    lp: [iih-2018/lp]
    vis: [iih-2018/pap]
    surg: [iih-2018/surg, iih-2018/nost]
    wl: [iih-2018/wl]
    acz: [iih-2018/acz]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Idiopathic intracranial hypertension' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
  - { from: 'box:img', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Swollen optic discs confirmed;<br/>blood pressure, blood count"] --> img{"MRI and venography within<br/>24 hours normal?"}
  img -->|no| abn["Treat what<br/>is found"]
  img -->|yes| lp["Lumbar puncture with<br/>opening pressure"]
  lp -->|high pressure| vis{"Sight at<br/>immediate risk?"}
  vis -->|yes| surg["Urgent CSF diversion,<br/>usually a shunt"]
  vis -->|no| wl["Weight loss, with<br/>help offered"]
  surg --> wl
  wl --> acz["Acetazolamide may be<br/>added; eye follow-up"]
```

Point at a box to see the recommendation behind it.

If MRI is not possible within 24 hours, CT is done first and MRI later. Steroids are not recommended.
