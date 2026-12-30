---
title: "Contraindication review before fibrinolysis for STEMI"
license: cc-by-4.0
diagram:
  summary: "Distinguish an absolute barrier to lysis from a relative concern requiring immediate discussion with a PCI centre."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Myocardial infarction" }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ar-stemi-reperfusion-2023/r05]
    absolute: [ar-stemi-reperfusion-2023/absolute]
    avoid: [ar-stemi-reperfusion-2023/absolute]
    refer: [ar-stemi-reperfusion-2023/absolute]
    relative: [ar-stemi-reperfusion-2023/relative]
    discuss: [ar-stemi-reperfusion-2023/relative]
    proceed: [ar-stemi-reperfusion-2023/clear]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Contraindication review before fibrinolysis for STEMI" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["STEMI within 12 hours<br/>Network considering fibrinolysis<br/>because primary PCI is delayed"] --> absolute{"Any absolute<br/>contraindication?"}
  absolute -->|yes| avoid["Do not give fibrinolysis"]
  avoid --> refer["Refer immediately for primary PCI<br/>if feasible within 12 hours of onset"]
  absolute -->|no| relative{"Any relative<br/>contraindication?"}
  relative -->|yes| discuss["Agree an urgent plan<br/>with the catheterisation centre"]
  relative -->|no| proceed["Proceed promptly under the<br/>network fibrinolysis protocol"]
```

Point at a box to see its supporting recommendation.

Apply the full contraindication checklist in Argentina’s Table 2 and the local emergency protocol. PCI means percutaneous coronary intervention.
