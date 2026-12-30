---
title: "Pubic lice: preventing reinfestation"
license: cdc-public-domain
diagram:
  summary: "Partner treatment, clothing and bedding, and what persistent itching means after treatment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pubic lice" }]
  specialties: [Sexual health, "General practice", "Dermatology", "Infectious diseases"]
  systems: ["Skin"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Adults"]
  boxes:
    start: [cdc-ectoparasitic-2021/check, cdc-ectoparasitic-2021/eye]
    eyes: [cdc-ectoparasitic-2021/eye]
    partner: [cdc-ectoparasitic-2021/partners]
    linen: [cdc-ectoparasitic-2021/laundry]
    contact: [cdc-ectoparasitic-2021/contact]
    review: [cdc-ectoparasitic-2021/response]
    noneYet: [cdc-ectoparasitic-2021/alternative]
    switchRx: [cdc-ectoparasitic-2021/alternative]
    check: [cdc-ectoparasitic-2021/response]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pubic lice: preventing reinfestation" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lashes, label: "Eyelashes", select: ["ZA:Eyelashes.l","ZA:Eyelashes.r"], view: front }
links:
  - { from: 'box:eyes', to: lashes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pubic lice<br/>Check for other sexually<br/>transmitted infections"]
  eyes(["Eyelashes affected?<br/>Keep skin treatments<br/>away from the eyes"])
  partner["Treat sexual partners<br/>from the past month"]
  linen["Decontaminate clothes<br/>and bedding"]
  contact(["Avoid sex until all are treated,<br/>items are clean and reassessment<br/>shows no infestation"])
  review["Reassess if symptoms<br/>persist at one week"]
  noneYet{"No response to a<br/>recommended regimen?"}
  switchRx(["Use a different regimen"])
  check(["Lice or eggs still near<br/>the skin?<br/>Consider retreatment"])
  start --> eyes
  start --> partner
  partner --> linen
  linen --> contact
  linen --> review
  review --> noneYet
  noneYet -->|yes| switchRx
  noneYet -->|partial response| check
```

Pubic lice can also affect the eyelashes. Keep skin treatments away from the eyes. Eyelash infestation requires separate eye-safe care.
