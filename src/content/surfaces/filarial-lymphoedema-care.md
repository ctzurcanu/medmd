---
title: "Lymphatic filariasis and chronic swelling"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When limb swelling needs immediate referral and how long-term care differs for hydrocele."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Lymphatic filariasis" }, { name: "Lymphoedema" }, { name: "Hydrocele" }]
  specialties: ["Dermatology", "Infectious diseases"]
  systems: ["Skin", "Immune system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    start: [who-skin-ntd-2026/filaria]
    acute: [who-skin-ntd-2026/attack]
    urgent: [who-skin-ntd-2026/attack]
    long: [who-skin-ntd-2026/filaria]
    skin: [who-skin-ntd-2026/leg-care]
    protect: [who-skin-ntd-2026/leg-care]
    specialist: [who-skin-ntd-2026/hydrocele]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Lymphatic filariasis and chronic swelling" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: leg, label: "Leg", select: ["TA98GROUP:A01.1.00.038"], view: front }
      - { id: feet, label: "Feet", select: ["ZA:collection:Left foot","ZA:collection:Right foot"], view: front }
links:
  - { from: 'box:acute', to: leg, type: shown-on-body }
  - { from: 'box:skin', to: feet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chronic complications of lymphatic filariasis"]
  acute{"New limb pain, redness or swelling?"}
  urgent["Refer immediately for possible secondary infection"]
  long{"Which complication needs care?"}
  skin["Wash and dry daily<br/>Check folds and toes for wounds"]
  protect["Elevate the limb and protect the feet"]
  specialist["Refer for specialist surgical assessment"]
  start --> acute
  acute -->|Yes| urgent
  acute -->|No| long
  long -->|Lymphoedema| skin
  long -->|Hydrocele| specialist
  skin --> protect
```

Assess the underlying infection as well as its complications. Chronic swelling can persist when tests for active infection are negative. Patients may need care for more than one complication.
