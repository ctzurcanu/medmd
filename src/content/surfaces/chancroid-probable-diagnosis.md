---
title: "Chancroid: criteria for a probable diagnosis"
license: cdc-public-domain
diagram:
  summary: "How ulcer appearance and tests for syphilis and herpes fit together."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chancroid" }, { name: "Genital ulcer" }]
  specialties: [Sexual health, "Infectious diseases", "Dermatology", "General practice"]
  systems: ["Reproductive system", "Lymphatic system", "Skin"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    pain: [cdc-chancroid-2021/pain]
    looks: [cdc-chancroid-2021/appearance]
    syphilis: [cdc-chancroid-2021/syphilis]
    herpes: [cdc-chancroid-2021/herpes]
    incomplete: [cdc-chancroid-2021/probable]
    probable: [cdc-chancroid-2021/probable]
    hiv: [cdc-chancroid-2021/hiv]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chancroid: criteria for a probable diagnosis" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: groin, label: "Superficial inguinal lymph nodes", select: ["ZA:Inferior superficial inguinal nodes.l","ZA:Inferior superficial inguinal nodes.r","ZA:Superolateral superficial inguinal nodes.l","ZA:Superolateral superficial inguinal nodes.r","ZA:Superomedial superficial inguinal nodes.l","ZA:Superomedial superficial inguinal nodes.r"], view: front }
links:
  - { from: 'box:looks', to: groin, type: shown-on-body }
---

```mermaid
flowchart TD
  pain{"One or more painful<br/>genital ulcers?"}
  looks{"Typical presentation and ulcer,<br/>with typical regional nodes<br/>if enlarged?"}
  syphilis{"No evidence of syphilis on direct<br/>testing or appropriately<br/>timed serology?"}
  herpes{"Ulcer test negative<br/>for herpes types 1 and 2?"}
  incomplete(["Criteria for probable<br/>chancroid not met"])
  probable["Probable chancroid"]
  hiv(["Test for HIV"])
  pain -->|yes| looks
  pain -->|no| incomplete
  looks -->|yes| syphilis
  looks -->|no| incomplete
  syphilis -->|yes| herpes
  syphilis -->|no or unknown| incomplete
  herpes -->|yes| probable
  herpes -->|no or unknown| incomplete
  probable --> hiv
```

CDC specifies syphilis serology at least 7–14 days after the ulcers first appeared when relying on a blood test.

The four criteria define a **probable** case. They cannot confirm or rule out infection on their own. Tender groin nodes can support the diagnosis, but their absence does not exclude it.
