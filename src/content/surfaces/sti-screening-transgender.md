---
title: "STI screening for transgender and gender-diverse people"
license: cdc-public-domain
diagram:
  summary: "How current anatomy, previous surgery and exposure sites guide the screening plan."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexually transmitted infections" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Transgender and gender-diverse people"]
  boxes:
    history: [cdc-trans-2021/discussion]
    hiv: [cdc-trans-2021/discussion]
    cervix: [cdc-trans-2021/cervix]
    surgery: [cdc-trans-2021/lengthening]
    neo: [cdc-trans-2021/vaginoplasty]
    annual: [cdc-trans-2021/cervix]
    swab: [cdc-trans-2021/lengthening]
    sites: [cdc-trans-2021/vaginoplasty]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "STI screening for transgender and gender-diverse people" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:cervix', to: cervix, type: shown-on-body }
  - { from: 'box:swab', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  history["Discuss current anatomy, surgery and exposures"]
  hiv["Offer HIV testing and discuss repeat screening"]
  cervix["Cervix present"]
  surgery["Metoidioplasty with urethral lengthening and no vaginectomy"]
  neo["After vaginoplasty"]
  annual["If sexually active and under 25, offer annual chlamydia and gonorrhoea screening"]
  swab["Include a cervical swab for bacterial STI assessment"]
  sites["Test all exposed sites, including the neovagina if exposed"]
  history --> hiv
  hiv --> cervix
  hiv --> surgery
  hiv --> neo
  cervix --> annual
  surgery --> swab
  neo --> sites
```

Ask which terms the patient prefers. Several branches can apply. After vaginoplasty there is no established best choice between a urine test and a swab for bacterial infections of the neovagina. Follow current cervical screening guidance when a cervix is present.
