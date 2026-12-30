---
title: "HIV testing and retesting during pregnancy"
license: cdc-public-domain
diagram:
  summary: "When to offer an initial HIV test and who needs another test during the third trimester."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "HIV infection in pregnancy" }]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    start: [cdc-pregnant-2021/prenatal]
    partner: [cdc-pregnant-2021/partner]
    choice: [cdc-pregnant-2021/prenatal]
    declines: [cdc-pregnant-2021/prenatal]
    status: [cdc-pregnant-2021/third, cdc-pregnant-2021/link]
    care: [cdc-pregnant-2021/link]
    risk: [cdc-pregnant-2021/third]
    repeat: [cdc-pregnant-2021/third]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV testing and retesting during pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["First antenatal visit<br/>Offer routine opt-out HIV testing"]
  partner["Offer testing to partners of unknown status"]
  choice{"Patient accepts?"}
  declines["Discuss concerns and revisit the offer"]
  status{"HIV status after testing?"}
  care["Link promptly to HIV and obstetric care"]
  risk["Review ongoing exposures and local incidence"]
  repeat["Repeat in the third trimester, preferably before 36 weeks"]
  start --> partner
  start --> choice
  choice -->|No| declines
  choice -->|Yes| status
  status -->|HIV diagnosed| care
  status -->|Negative| risk
  risk -->|Increased risk| repeat
```

This is a US antenatal screening pathway. Increased risk includes a new partner, an STI during pregnancy, injection drug use or care in a high-incidence setting. Possible acute infection or a recent exposure requires separate prompt assessment. Labour and newborn testing follow separate guidance.
