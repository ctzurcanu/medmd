---
title: 'Vitamin A in pregnancy and after birth'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Separating night blindness prevention from HIV prevention and routine postpartum supplementation.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Vitamin A deficiency' }, { name: 'HIV infection' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Pregnant women, Women]
  boxes:
    start: [who-maternal-2025/vitamin-A-postpartum, who-maternal-2025/vitamin-A-HIV]
    postpartum: [who-maternal-2025/vitamin-A-postpartum]
    later: [who-maternal-2025/vitamin-A-postpartum]
    hiv: [who-maternal-2025/vitamin-A-HIV]
    skip: [who-maternal-2025/vitamin-A-HIV]
    prevent: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin A in pregnancy and after birth' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review the reason for<br/>maternal vitamin A"] --> postpartum{"After birth?"}
  postpartum -->|yes| later(["Avoid routine use to prevent<br/>maternal or infant illness"])
  postpartum -->|no| hiv{"Goal is preventing<br/>HIV transmission?"}
  hiv -->|yes| skip(["Do not use vitamin A<br/>for this purpose"])
  hiv -->|no| prevent(["Check eligibility for prevention<br/>of night blindness"])
  click prevent "/diagrams/pregnancy-vitamin-a"
```

Continue indicated HIV prevention and treatment. Individual treatment of vitamin A deficiency or eye disease falls outside this prevention guidance.
