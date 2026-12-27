---
title: "Gonorrhoea: treatment"
license: cdc-public-domain
diagram:
  summary: "The injection, what changes with an allergy or an infection of the throat, and tests afterwards."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Gonorrhea }]
  specialties: [General practice, Gynaecology, Infectious diseases]
  systems: [Reproductive system, Urinary system]
  stages: [Treatment, Follow-up]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    allergy: [cdc-gonorrhoea-2021/allergy]
    gent: [cdc-gonorrhoea-2021/allergy]
    cef: [cdc-gonorrhoea-2021/regimen]
    ct: [cdc-gonorrhoea-2021/chlamydia]
    doxy: [cdc-gonorrhoea-2021/chlamydia]
    partners: [cdc-gonorrhoea-2021/partners]
    throat: [cdc-gonorrhoea-2021/cure]
    cure: [cdc-gonorrhoea-2021/cure]
    fail: [cdc-gonorrhoea-2021/failure]
    culture: [cdc-gonorrhoea-2021/failure]
    retest: [cdc-gonorrhoea-2021/retest]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Gonorrhoea: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: oropharynx, label: "Throat (oropharynx)", latin: "pars oralis pharyngis", select: ["ZA:Oropharynx"], view: side }
      - { id: urethra, label: "Urethra", latin: "urethra masculina", select: ["ZA:Urethra"] }
links:
  - { from: 'box:throat', to: oropharynx, type: shown-on-body }
  - { from: 'box:start', to: urethra, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Uncomplicated gonorrhoea found"]
  allergy{"Cephalosporin allergy?"}
  gent["Gentamicin 240 mg by injection and azithromycin 2 g; for the throat, ask a specialist"]
  cef["Ceftriaxone 500 mg into a muscle; 1 g from 150 kg"]
  ct{"Chlamydia excluded?"}
  doxy["Add doxycycline 100 mg twice a day for 7 days"]
  partners["Treat partners of the past 60 days"]
  throat{"Infection of the throat?"}
  cure["Test of cure after 7 to 14 days"]
  fail{"Symptoms persist or test positive, without new contact?"}
  culture(["Culture, susceptibility, report within 24 hours"])
  retest(["Test again after 3 months"])
  start --> allergy
  allergy -->|"yes"| gent
  allergy -->|"no"| cef
  gent --> partners
  cef --> ct
  ct -->|"no"| doxy
  ct -->|"yes"| partners
  doxy --> partners
  partners --> throat
  throat -->|"yes"| cure
  throat -->|"no"| fail
  cure --> fail
  fail -->|"yes"| culture
  fail -->|"no"| retest
```
