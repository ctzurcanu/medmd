---
title: "Yaws recognition and contact care"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How to evaluate a suspected case in an endemic area and respond once active yaws is diagnosed."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Yaws" }]
  specialties: ["Infectious diseases", "Dermatology", "Public health"]
  systems: ["Skin"]
  stages: ["Diagnosis", "Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    start: [who-skin-ntd-2026/yaws-signs]
    look: [who-skin-ntd-2026/yaws-signs]
    test: [who-skin-ntd-2026/yaws-test]
    confirm: [who-skin-ntd-2026/yaws-test]
    review: [who-skin-ntd-2026/yaws-test]
    caseCare: [who-skin-ntd-2026/yaws-contact]
    contacts: [who-skin-ntd-2026/yaws-contact]
    find: [who-skin-ntd-2026/yaws-contact]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Yaws recognition and contact care" }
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
  start["Possible yaws in an endemic area"]
  look["Assess a warty growth or raised-edge ulcer"]
  test["Combine serology with clinical evaluation"]
  confirm{"Active yaws diagnosed?"}
  review["Reconsider syphilis and other causes"]
  caseCare["Treat and report the case"]
  contacts["Treat household and close contacts even without symptoms"]
  find["Look for further cases at home, school and in the community"]
  start --> look
  look --> test
  test --> confirm
  confirm -->|No or unclear| review
  confirm -->|Yes| caseCare
  caseCare --> contacts
  caseCare --> find
```

Ulcers can have other causes. A dual rapid antibody test can help distinguish a past infection from active disease but cannot distinguish yaws from syphilis. Clinical interpretation is especially important in adults.
