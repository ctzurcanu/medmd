---
title: "Doxycycline after sex to prevent bacterial infections"
license: cdc-public-domain
diagram:
  summary: "Who is offered doxycycline after sex, how it is taken, and follow-up."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Sexually transmitted diseases, bacterial" }]
  specialties: [Infectious diseases, General practice]
  systems: [Reproductive system]
  stages: [Prevention, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    who: [cdc-doxypep-2024/who]
    sti: [cdc-doxypep-2024/who]
    other: [cdc-doxypep-2024/others]
    offer: [cdc-doxypep-2024/who]
    dose: [cdc-doxypep-2024/dose]
    follow: [cdc-doxypep-2024/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Doxycycline after sex to prevent bacterial infections" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person without a bacterial STI now"]
  who{"Man who has sex with men, or transgender woman?"}
  sti{"Gonorrhoea, chlamydia or syphilis in the past 12 months?"}
  other(["May be discussed at increased risk; not assessed in studies"])
  offer["Discuss benefits and risks, offer"]
  dose["200 mg within 72 hours after sex, at most once in 24 hours"]
  follow(["Every 3 to 6 months: STI and HIV tests, review the need"])
  start --> who
  who -->|"yes"| sti
  who -->|"no"| other
  sti -->|"no"| other
  sti -->|"yes"| offer
  offer --> dose
  dose --> follow
```
