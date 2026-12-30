---
title: "Planning safe partner notification after an STI diagnosis"
license: cdc-public-domain
diagram:
  summary: "How the risk of violence and available public health services affect partner notification."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexually transmitted infections" }]
  specialties: ["Sexual health", "Public health"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    safety: [cdc-clinical-partnerservices-2021/safety]
    exception: [cdc-clinical-partnerservices-2021/safety]
    local: [cdc-clinical-partnerservices-2021/public]
    priority: [cdc-clinical-partnerservices-2021/public]
    agency: [cdc-clinical-partnerservices-2021/public]
    decide: [cdc-clinical-partnerservices-2021/choice]
    self: [cdc-clinical-partnerservices-2021/choice]
    service: [cdc-clinical-partnerservices-2021/choice]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning safe partner notification after an STI diagnosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  safety{"Could notification put someone at risk of violence?"}
  exception["Avoid routine advice to notify directly"]
  local["Check local partner services"]
  priority{"New HIV, infectious syphilis or suspected resistant gonorrhoea?"}
  agency["Involve public health services"]
  decide["Agree on a safe way to notify partners"]
  self["Patient notifies partners and encourages assessment"]
  service["With permission, clinician or public health team notifies"]
  safety -->|Yes| exception
  safety -->|No| local
  local --> priority
  priority -->|Yes| agency
  priority -->|No| decide
  decide --> self
  decide --> service
```

Check local public health procedures. Partner services can help arrange assessment, testing, treatment and HIV prevention. The diagnosing clinician should discuss partner care even when local services are limited.
