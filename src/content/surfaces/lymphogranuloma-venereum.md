---
title: "Lymphogranuloma venereum: when to treat on suspicion"
license: cdc-public-domain
diagram:
  summary: "Three presentations that warrant treatment for LGV before test results arrive."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Lymphogranuloma venereum" }, { name: "Proctocolitis" }, { name: "Genital ulcer" }]
  specialties: [Sexual health, "Infectious diseases", "General practice"]
  systems: ["Lymphatic system", "Reproductive system", "Digestive system"]
  stages: ["Diagnosis", "Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    start: [cdc-lgv-2021/assessment]
    clinical: [cdc-lgv-2021/rectal, cdc-lgv-2021/nodes, cdc-lgv-2021/ulcer]
    bowel: [cdc-lgv-2021/rectal]
    bubo: [cdc-lgv-2021/nodes]
    ulcer: [cdc-lgv-2021/ulcer]
    treat: [cdc-lgv-2021/early]
    review: [cdc-lgv-2021/follow]
    test: [cdc-lgv-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Lymphogranuloma venereum: when to treat on suspicion" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: groin, label: "Superficial inguinal lymph nodes", select: ["ZA:Inferior superficial inguinal nodes.l","ZA:Inferior superficial inguinal nodes.r","ZA:Superolateral superficial inguinal nodes.l","ZA:Superolateral superficial inguinal nodes.r","ZA:Superomedial superficial inguinal nodes.l","ZA:Superomedial superficial inguinal nodes.r"], view: front }
      - { id: rectum, label: "Rectum", select: ["FMA14544"], view: side }
links:
  - { from: 'box:bowel', to: rectum, type: shown-on-body }
  - { from: 'box:bubo', to: groin, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected LGV<br/>Check for other causes and request<br/>a chlamydia NAAT at the affected site"]
  clinical{"Which findings support LGV?"}
  bowel["Proctocolitis with features such as<br/>bloody discharge or rectal ulcers"]
  bubo["Severe groin node swelling<br/>with a bubo"]
  ulcer["Genital ulcer after<br/>other causes are excluded"]
  treat["Any of these findings<br/>Treat at the initial visit"]
  review["Follow until signs<br/>and symptoms resolve"]
  test(["Retest for chlamydia<br/>at about three months"])
  start --> clinical
  clinical --> bowel
  clinical --> bubo
  clinical --> ulcer
  bowel --> treat
  bubo --> treat
  ulcer --> treat
  treat --> review
  review --> test
```

A bubo is a swollen lymph node that feels fluid-filled or contains pus. A standard chlamydia nucleic acid amplification test (NAAT) cannot distinguish LGV from other chlamydia infections. Only an LGV-specific molecular test can confirm it.
