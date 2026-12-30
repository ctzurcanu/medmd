---
title: 'Starting HIV treatment in South African hospitals'
license: za-ndoh
diagram:
  summary: 'South African guidance for adults weighing at least 30 kg, with separate timing for TB meningitis and other TB.'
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
      - { id: body, body: true, title: 'Starting HIV treatment in South African hospitals' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["HIV confirmed in an adult<br/>weighing at least 30 kg"] --> oi{"Tuberculosis or<br/>cryptococcal meningitis?"}
  oi -->|no| day["Start now, the same<br/>day if ready"]
  oi -->|TB meningitis| t8["Start at<br/>8 weeks"]
  oi -->|Other TB| tb{"CD4 below 50 cells/mm³?"}
  oi -->|Cryptococcal meningitis| cr["Wait 4–6<br/>weeks"]
  tb -->|yes| t2["Start within<br/>2 weeks"]
  tb -->|no| t8
  day --> kid{"eGFR below 50 mL/min?"}
  t2 --> kid
  t8 --> kid
  cr --> kid
  kid -->|no| tld["Tenofovir disoproxil,<br/>lamivudine and dolutegravir"]
  kid -->|yes| alt["Another choice without<br/>tenofovir disoproxil"]
```

This pathway follows the South African adult hospital guideline. [WHO guidance for drug-susceptible TB](../tb-hiv-art-timing/) differs on timing. Check the applicable local protocol and medication interactions.

Waiting applies from the start of treatment of the other infection. When this dolutegravir regimen is used with rifampicin, the guideline specifies an extra dose 12 hours later through two weeks after TB treatment ends. See [cryptococcal screening](../cryptococcal-screening-hiv/).
