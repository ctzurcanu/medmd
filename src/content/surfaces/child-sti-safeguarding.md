---
title: "STI assessment after suspected child sexual abuse"
license: cdc-public-domain
diagram:
  summary: "How experienced clinicians choose and confirm tests in prepubertal children."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Child sexual abuse" }, { name: "Sexually transmitted infections" }]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Children"]
  boxes:
    care: [cdc-sexual-assault-children-2021/protect]
    history: [cdc-sexual-assault-children-2021/test]
    details: [cdc-sexual-assault-children-2021/sites]
    sites: [cdc-sexual-assault-children-2021/sites]
    select: [cdc-sexual-assault-children-2021/test, cdc-sexual-assault-children-2021/sites]
    positive: [cdc-sexual-assault-children-2021/confirm]
    other: [cdc-sexual-assault-children-2021/confirm]
    later: [cdc-sexual-assault-children-2021/review]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "STI assessment after suspected child sexual abuse" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  care["Arrange specialist care and follow child protection reporting requirements"]
  history["Review symptoms, exposure, contacts and requests for testing"]
  details{"Unable to describe the exposure?"}
  sites["Consider urogenital, throat and rectal testing"]
  select["Individualise testing and use highly specific tests"]
  positive["Confirm initial positive gonorrhoea or chlamydia results"]
  other["For a diagnosed STI, assess for other infections"]
  later["Consider reassessment about two weeks after recent exposure"]
  care --> history
  history --> details
  details -->|Yes| sites
  details -->|No| select
  sites --> select
  select -->|Initial positive| positive
  positive --> other
  select -->|Negative or incomplete evaluation| later
```

Safeguarding and any urgent care take priority. In the United States, report reasonable suspicion of abuse under applicable child protection requirements. An infection cannot be interpreted in isolation. Some infections may have nonsexual or perinatal explanations.
