---
title: "Sexually transmitted infections: counselling"
license: uspstf
diagram:
  summary: "Who is offered counselling to prevent infections, and in which form."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Sexually transmitted diseases }]
  specialties: [General practice, Gynaecology, Infectious diseases]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    teen: [uspstf-sti-counselling-2020/counsel]
    risk: [uspstf-sti-counselling-2020/risk]
    no: [uspstf-sti-counselling-2020/counsel]
    offer: [uspstf-sti-counselling-2020/counsel]
    time: [uspstf-sti-counselling-2020/how]
    long: [uspstf-sti-counselling-2020/how]
    short: [uspstf-sti-counselling-2020/how]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sexually transmitted infections: counselling" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sexually active person"]
  teen{"Adolescent?"}
  risk{"Adult at increased risk?"}
  no(["No routine counselling"])
  offer["Offer behavioural counselling"]
  time{"Time for several sessions?"}
  long(["Group or several sessions, over 120 minutes in all"])
  short(["Short session under 30 minutes, media, or referral"])
  start --> teen
  teen -->|"yes"| offer
  teen -->|"no"| risk
  risk -->|"yes"| offer
  risk -->|"no"| no
  offer --> time
  time -->|"yes"| long
  time -->|"no"| short
```
