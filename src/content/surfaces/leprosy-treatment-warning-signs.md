---
title: "Recognising leprosy reactions and drug toxicity"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which changes during leprosy care require immediate specialist assessment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Leprosy" }, { name: "Leprosy reactions" }]
  specialties: ["Dermatology", "Infectious diseases"]
  systems: ["Skin", "Nervous system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    check: [who-skin-ntd-2026/review-leprosy]
    inflamed: [who-skin-ntd-2026/reaction-types]
    nodules: [who-skin-ntd-2026/reaction-types]
    drug: [who-skin-ntd-2026/toxicity]
    reversal: [who-skin-ntd-2026/reaction-types]
    typeTwo: [who-skin-ntd-2026/reaction-types]
    send: [who-skin-ntd-2026/reaction, who-skin-ntd-2026/toxicity]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising leprosy reactions and drug toxicity" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:check', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  check["Review skin, nerve function and drug tolerance"]
  inflamed["Red or swollen existing lesions"]
  nodules["New painful nodules with or without fever"]
  drug["Redness and peeling, fever or jaundice on treatment"]
  reversal["Suspect a type 1 reaction"]
  typeTwo["Suspect a type 2 reaction"]
  send["Arrange immediate specialist assessment"]
  check --> inflamed
  check --> nodules
  check --> drug
  inflamed --> reversal
  nodules --> typeTwo
  reversal --> send
  typeTwo --> send
  drug -->|Possible toxicity| send
```

A type 1 reaction may inflame existing lesions. Type 2 reactions can cause new painful nodules with fever or joint pain. Either reaction can injure nerves. These warning signs can overlap and referral should not wait for a precise classification.
