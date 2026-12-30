---
title: "Partner questions after a positive cervical HPV test"
license: cdc-public-domain
diagram:
  summary: "How to explain what a positive result means and whether partners need testing."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Human papillomavirus infection" }]
  specialties: ["Sexual health", "Gynaecology"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    result: [cdc-hpv-cancer-2021/meaning]
    explain: [cdc-hpv-cancer-2021/meaning]
    care: [cdc-hpv-cancer-2021/meaning]
    question: [cdc-hpv-cancer-2021/partners]
    notice: [cdc-hpv-cancer-2021/partners]
    testing: [cdc-hpv-cancer-2021/partners]
    prevention: [cdc-hpv-cancer-2021/counselling]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Partner questions after a positive cervical HPV test" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  result["Positive cervical HPV test"]
  explain["Explain that HPV can become detectable years after exposure"]
  care["Arrange appropriate follow-up of the screening result"]
  question{"What does the patient want to discuss?"}
  notice["Discuss the uncertain benefit of disclosure"]
  testing["No partner HPV test solely for this exposure"]
  prevention["Condoms reduce risk but leave some skin uncovered"]
  result --> explain
  explain --> care
  care --> question
  question -->|Disclosure| notice
  question -->|Partner testing| testing
  question -->|Prevention| prevention
```

A positive HPV result can reflect an earlier infection. The result alone cannot establish when or from whom someone acquired HPV. The patient still needs appropriate follow-up for their own screening result.
