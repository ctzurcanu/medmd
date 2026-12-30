---
title: "Anogenital warts: biopsy and referral"
license: cdc-public-domain
diagram:
  summary: "Recognising atypical lesions and deciding when cervical or anal warts need specialist assessment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Genital warts" }, { name: "Human papillomavirus infection" }]
  specialties: [Sexual health, "Dermatology", "Gynaecology", "Colorectal surgery"]
  systems: ["Skin", "Reproductive system", "Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    start: [cdc-anogenital-warts-2021/look]
    atypical: [cdc-anogenital-warts-2021/atypical]
    biopsy: [cdc-anogenital-warts-2021/atypical]
    doubt: [cdc-anogenital-warts-2021/consider]
    consider: [cdc-anogenital-warts-2021/consider]
    site: [cdc-anogenital-warts-2021/cervix, cdc-anogenital-warts-2021/external, cdc-anogenital-warts-2021/internal]
    cervix: [cdc-anogenital-warts-2021/cervix]
    growth: [cdc-anogenital-warts-2021/cervix]
    outside: [cdc-anogenital-warts-2021/external]
    inside: [cdc-anogenital-warts-2021/internal]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Anogenital warts: biopsy and referral" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix of the uterus", select: ["TA98FEMALE:A09.1.03.010"], view: front }
      - { id: canal, label: "Anal canal", select: ["TAGROUP:A05.7.05.001"], view: side }
links:
  - { from: 'box:cervix', to: cervix, type: shown-on-body }
  - { from: 'box:outside', to: canal, type: shown-on-body }
  - { from: 'box:inside', to: canal, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Inspect the suspected wart"]
  atypical{"Pigmented, firm, fixed,<br/>bleeding, ulcerated or<br/>otherwise atypical?"}
  biopsy["Biopsy indicated"]
  doubt{"Doubt about diagnosis,<br/>poor response or worsening<br/>during treatment?"}
  consider["Consider biopsy, especially<br/>with impaired immunity"]
  site{"Any of these sites?"}
  cervix["Cervix<br/>Consult a specialist"]
  growth(["Outward-growing wart<br/>Biopsy before treatment"])
  outside(["External anal warts<br/>Consider examining<br/>the anal canal"])
  inside(["Intra-anal warts<br/>Consult a colorectal<br/>specialist"])
  start --> atypical
  atypical -->|yes| biopsy
  atypical -->|no| doubt
  doubt -->|yes| consider
  biopsy --> site
  consider --> site
  doubt -->|no| site
  site --> cervix
  cervix --> growth
  site --> outside
  site --> inside
```

Several indications may apply at once. An HPV test cannot confirm a wart. Other lesions can look similar, including those of secondary syphilis.
