---
title: "Sexual contacts of someone with early syphilis"
license: cdc-public-domain
diagram:
  summary: "How exposure timing, test availability and follow-up affect presumptive treatment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Syphilis" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Prevention", "Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    contact: [cdc-syphilis-2021/contacts]
    tests: [cdc-syphilis-2021/contacts]
    when: [cdc-syphilis-2021/recent, cdc-syphilis-2021/earlier]
    recent: [cdc-syphilis-2021/recent]
    delay: [cdc-syphilis-2021/earlier]
    treat: [cdc-syphilis-2021/earlier]
    result: [cdc-syphilis-2021/earlier]
    negative: [cdc-syphilis-2021/earlier]
    positive: [cdc-syphilis-2021/earlier]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sexual contacts of someone with early syphilis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  contact["Confidentially notify partners and arrange assessment"]
  tests["Examine and test for syphilis"]
  when{"Time from exposure to diagnosis?"}
  recent["Treat for presumed early syphilis even if serology is negative"]
  delay{"Results delayed and follow-up uncertain?"}
  treat["Treat presumptively for early syphilis"]
  result{"Serology?"}
  negative["No treatment for this exposure"]
  positive["Assess stage and treat accordingly"]
  contact --> tests
  tests --> when
  when -->|Under 90 days| recent
  when -->|Over 90 days| delay
  delay -->|Yes| treat
  delay -->|No| result
  result -->|Negative| negative
  result -->|Positive| positive
```

This applies after exposure to primary, secondary or early latent syphilis. Count from the date of diagnosis in the person with syphilis. CDC describes intervals shorter and longer than 90 days without specifying the exact boundary day.
