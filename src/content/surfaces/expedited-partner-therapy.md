---
title: "Expedited partner therapy for chlamydia or gonorrhoea"
license: cdc-public-domain
diagram:
  summary: "When to offer treatment through the patient if partners are unlikely to obtain prompt care."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chlamydia" }, { name: "Gonorrhoea" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Prevention", "Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    legal: [cdc-clinical-ept-2021/access]
    visit: [cdc-clinical-ept-2021/access, cdc-clinical-ept-2021/indication]
    infection: [cdc-clinical-ept-2021/indication]
    chlamydia: [cdc-clinical-ept-2021/access, cdc-clinical-ept-2021/indication]
    gonorrhoea: [cdc-clinical-ept-2021/indication]
    offer: [cdc-clinical-ept-2021/indication, cdc-clinical-ept-2021/shared]
    pack: [cdc-clinical-ept-2021/counsel]
    check: [cdc-clinical-ept-2021/counsel]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Expedited partner therapy for chlamydia or gonorrhoea" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  legal{"Expedited therapy allowed locally?"}
  visit["Arrange direct partner care"]
  infection{"Which infection?"}
  chlamydia{"Chlamydia contact unlikely to receive prompt treatment?"}
  gonorrhoea{"Gonorrhoea contact still unlikely to attend after referral efforts?"}
  offer["Offer expedited therapy and discuss limitations"]
  pack["Provide instructions, pregnancy and allergy warnings"]
  check["Advise prompt HIV and STI assessment"]
  legal -->|No| visit
  legal -->|Yes| infection
  infection -->|Chlamydia| chlamydia
  infection -->|Gonorrhoea| gonorrhoea
  chlamydia -->|No| visit
  gonorrhoea -->|No| visit
  chlamydia -->|Yes| offer
  gonorrhoea -->|Yes| offer
  offer --> pack
  pack --> check
```

Check current local rules for each infection. Expedited partner therapy supplies medication or a prescription without examining the partner. For men who have sex with men, use shared decision-making given the risk of missed HIV or other infections.
