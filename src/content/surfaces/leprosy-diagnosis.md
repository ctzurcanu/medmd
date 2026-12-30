---
title: "Recognising and classifying leprosy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which findings support a diagnosis and how nerve involvement changes classification."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Leprosy" }]
  specialties: ["Dermatology", "Infectious diseases"]
  systems: ["Skin", "Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Children"]
  boxes:
    start: [who-skin-ntd-2026/cardinal]
    skin: [who-skin-ntd-2026/cardinal]
    nerve: [who-skin-ntd-2026/cardinal]
    smear: [who-skin-ntd-2026/cardinal]
    review: [who-skin-ntd-2026/uncertain]
    criteria: [who-skin-ntd-2026/classify]
    multi: [who-skin-ntd-2026/classify]
    few: [who-skin-ntd-2026/classify]
    urgent: [who-skin-ntd-2026/reaction]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising and classifying leprosy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:start', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Examine suspicious skin lesions and peripheral nerves"]
  skin{"Definite loss of sensation in a lesion?"}
  nerve{"Enlarged nerve with sensory loss or weakness?"}
  smear{"Bacilli on a slit-skin smear?"}
  review["Refer if uncertain<br/>Arrange review if suspicion persists"]
  criteria{"Nerve involvement, positive smear or six or more lesions?"}
  multi["Multibacillary leprosy"]
  few["Paucibacillary leprosy"]
  urgent["Refer immediately if a reaction is suspected"]
  start --> skin
  skin -->|Yes| criteria
  skin -->|No| nerve
  nerve -->|Yes| multi
  nerve -->|No| smear
  smear -->|Yes| multi
  smear -->|No or unavailable| review
  criteria -->|Yes| multi
  criteria -->|No, one to five lesions| few
  multi --> urgent
  few --> urgent
```

A pale or red patch can be a presenting sign. Check skin sensation and nerve function. An enlarged nerve alone does not establish the diagnosis. A suspected leprosy reaction requires immediate specialist referral.
