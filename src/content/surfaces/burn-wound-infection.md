---
title: 'Checking a burn wound for infection'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When local changes warrant antibiotics and which findings raise concern for invasive infection.'
  topic: 'Emergencies and surgery'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Burns' }, { name: 'Wound infection' }]
  specialties: [Surgery, Emergency medicine, Infectious diseases]
  systems: [Skin]
  stages: [Prevention, Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [who-aware-2022/17-check]
    danger: [who-aware-2022/17-check]
    urgent: [who-aware-2022/17-check, who-aware-2022/17-tests, who-aware-2022/17-treat]
    local: [who-aware-2022/17-check, who-aware-2022/17-treat]
    before: [who-aware-2022/17-care]
    care: [who-aware-2022/17-care]
    tests: [who-aware-2022/17-tests]
    treat: [who-aware-2022/17-treat]
    watch: [who-aware-2022/17-check, who-aware-2022/17-care]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Checking a burn wound for infection' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review the burn and nearby skin<br/>Look for increasing pain,<br/>redness or swelling"] --> danger{"Wound colour change,<br/>systemic illness or<br/>invasive infection?"}
  danger -->|yes| urgent(["Urgent assessment for<br/>invasive infection and sepsis"])
  danger -->|no| local{"Clinical evidence of<br/>local infection?"}
  local -->|no| before["Avoid routine<br/>preventive antibiotics"]
  local -->|yes| tests["Mild local infection rarely<br/>needs cultures or blood tests"]
  tests --> treat["Treat the infection<br/>with antibiotics"]
  before --> care["Clean and dress daily<br/>Remove dead tissue as needed"]
  treat --> care
  care --> watch(["Monitor for progression"])
```

Redness alone is unreliable. The inflammatory response to a burn also limits the value of infection markers. This guide covers local infection after the initial burn assessment. Severe infection requires urgent care.
