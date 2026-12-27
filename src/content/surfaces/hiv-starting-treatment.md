---
title: 'Starting HIV treatment'
license: za-ndoh
diagram:
  summary: 'When to start, and with what.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'HIV infection' }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-hiv/s1]
    oi: [za-hiv/s1, za-hiv/s2, za-hiv/s3]
    day: [za-hiv/s1]
    tb: [za-hiv/s2]
    cr: [za-hiv/s3]
    t2: [za-hiv/s2]
    t8: [za-hiv/s2]
    kid: [za-hiv/s6]
    tld: [za-hiv/s4, za-hiv/s5]
    alt: [za-hiv/s6]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Starting HIV treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["HIV confirmed"] --> oi{"Tuberculosis or<br/>cryptococcal meningitis?"}
  oi -->|no| day["Start now, the same<br/>day if ready"]
  oi -->|tuberculosis| tb{"CD4 under 50?"}
  oi -->|cryptococcal| cr["Wait 4–6<br/>weeks"]
  tb -->|yes| t2["Start within<br/>2 weeks"]
  tb -->|no, or meningitis| t8["Start at<br/>8 weeks"]
  day --> kid{"eGFR under 50?"}
  t2 --> kid
  t8 --> kid
  cr --> kid
  kid -->|no| tld["Tenofovir, lamivudine,<br/>dolutegravir"]
  kid -->|yes| alt["Another choice without<br/>tenofovir disoproxil"]
```

Point at a box to see the recommendation behind it.

Waiting applies from the start of treatment of the other infection. With rifampicin, dolutegravir is taken twice a day. See [cryptococcal screening](../cryptococcal-screening-hiv/).
