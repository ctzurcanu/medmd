---
title: "STI screening sites for men who have sex with men"
license: cdc-public-domain
diagram:
  summary: "How exposures in the past year determine where to screen for gonorrhoea and chlamydia."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chlamydia" }, { name: "Gonorrhoea" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system", "Digestive system"]
  stages: ["Screening"]
  patients: ["Men who have sex with men"]
  boxes:
    start: [cdc-msm-2021/sites]
    urine: [cdc-msm-2021/urogenital]
    rectal: [cdc-msm-2021/rectal]
    throat: [cdc-msm-2021/oral]
    risk: [cdc-msm-2021/interval]
    frequent: [cdc-msm-2021/interval]
    annual: [cdc-msm-2021/sites]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "STI screening sites for men who have sex with men" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: urethra, label: "Urethra", select: ["ZA:Urethra"], view: front }
      - { id: rectum, label: "Rectum", select: ["FMA14544"], view: front }
      - { id: throat, label: "Pharynx", select: ["LOCAL:male:pharynx"], view: front }
links:
  - { from: 'box:urine', to: urethra, type: shown-on-body }
  - { from: 'box:rectal', to: rectum, type: shown-on-body }
  - { from: 'box:throat', to: throat, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Review all exposure sites in the past year"]
  urine["Insertive sex<br/>Urine test for both infections"]
  rectal["Receptive anal sex<br/>Rectal test for both infections"]
  throat["Receptive oral sex<br/>Throat test for gonorrhoea"]
  risk{"Ongoing risk or multiple partners?"}
  frequent["Repeat every three to six months"]
  annual["Screen at least annually"]
  start --> urine
  start --> rectal
  start --> throat
  urine --> risk
  rectal --> risk
  throat --> risk
  risk -->|Yes| frequent
  risk -->|No| annual
```

Use nucleic acid amplification tests (NAATs) at applicable sites, including after condom use. Offer rectal or throat tests after discussion even if exposures were not reported. CDC does not advise routine throat screening for chlamydia.
