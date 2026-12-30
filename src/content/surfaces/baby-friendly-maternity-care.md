---
title: 'Breastfeeding policy in maternity and newborn services'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'What facilities should check before staff provide feeding support and when families go home.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Breastfeeding' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Infants, Women]
  boxes:
    start: [who-baby-friendly-2018/1a, who-baby-friendly-2018/1bc]
    code: [who-baby-friendly-2018/1a, who-baby-friendly-2018/1bc]
    fix: [who-baby-friendly-2018/1a, who-baby-friendly-2018/1bc]
    staff: [who-baby-friendly-2018/2-3]
    train: [who-baby-friendly-2018/2-3]
    before: [who-baby-friendly-2018/2-3]
    home: [who-baby-friendly-2018/10]
    review: [who-baby-friendly-2018/1bc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Breastfeeding policy in maternity and newborn services' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review the written infant feeding policy"] --> code{"Marketing Code and<br/>relevant resolutions<br/>fully addressed?"}
  code -->|no| fix["Correct gaps and communicate<br/>the policy to staff and families"]
  code -->|yes| staff{"Can staff demonstrate<br/>feeding support skills?"}
  fix --> staff
  staff -->|no| train["Train staff and verify skills"]
  staff -->|yes| before["Discuss breastfeeding with<br/>families before birth"]
  train --> before
  before --> home["Arrange continued feeding<br/>support before discharge"]
  home --> review(["Monitor practice using service data"])
```

The International Code of Marketing of Breast-milk Substitutes and subsequent World Health Assembly resolutions inform facility policy. Review how the team puts the policy into practice at birth, on the ward and after discharge.
