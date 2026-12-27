---
title: "Syphilis: treatment by stage"
license: cdc-public-domain
diagram:
  summary: "Which dose for which stage, allergy, and the blood tests afterwards."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Syphilis }, { name: "Syphilis, latent" }]
  specialties: [Infectious diseases, General practice, Dermatology]
  systems: [Reproductive system, Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults, Pregnant women]
  boxes:
    start: [cdc-syphilis-primary-2021/hiv]
    neuro: [cdc-syphilis-primary-2021/csf]
    csf: [cdc-syphilis-primary-2021/csf]
    allergy: [cdc-syphilis-primary-2021/allergy, cdc-syphilis-latent-2021/allergy]
    preg: [cdc-syphilis-primary-2021/allergy, cdc-syphilis-latent-2021/allergy]
    desens: [cdc-syphilis-primary-2021/allergy, cdc-syphilis-latent-2021/allergy]
    doxy: [cdc-syphilis-primary-2021/allergy, cdc-syphilis-latent-2021/allergy]
    stage: [cdc-syphilis-primary-2021/regimen, cdc-syphilis-latent-2021/late]
    one: [cdc-syphilis-primary-2021/regimen, cdc-syphilis-latent-2021/early]
    three: [cdc-syphilis-latent-2021/late]
    follow: [cdc-syphilis-primary-2021/follow, cdc-syphilis-latent-2021/follow]
    ok: [cdc-syphilis-primary-2021/follow, cdc-syphilis-latent-2021/follow]
    again: [cdc-syphilis-latent-2021/follow]
    done: [cdc-syphilis-primary-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Syphilis: treatment by stage" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: "Brain", latin: "encephalon", select: ["ZA:collection:Brain"], view: side }
links:
  - { from: 'box:csf', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Syphilis confirmed: also test for HIV"]
  neuro{"Neurological or eye signs?"}
  csf(["Examine cerebrospinal fluid, specialist treatment"])
  allergy{"Penicillin allergy?"}
  preg{"Pregnant?"}
  desens["Desensitise"]
  doxy["Doxycycline 100 mg twice a day: 14 days; 28 days when late or unknown"]
  stage{"Primary, secondary or early latent?"}
  one["Benzathine penicillin G 2.4 million units, once"]
  three["2.4 million units a week for 3 weeks"]
  follow["Titres at 6 and 12 months; at 24 months too when latent"]
  ok{"Lasting fourfold rise or symptoms?"}
  again(["Reinfection or failure: evaluate, treat again"])
  done(["Expected: titre falls at least fourfold"])
  start --> neuro
  neuro -->|"yes"| csf
  neuro -->|"no"| allergy
  allergy -->|"no"| stage
  allergy -->|"yes"| preg
  preg -->|"yes"| desens
  desens --> stage
  preg -->|"no"| doxy
  stage -->|"yes"| one
  stage -->|"no"| three
  one --> follow
  three --> follow
  doxy --> follow
  follow --> ok
  ok -->|"yes"| again
  ok -->|"no"| done
```
