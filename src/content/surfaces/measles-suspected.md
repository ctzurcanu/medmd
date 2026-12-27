---
title: 'Suspected measles'
license: ogl-3.0
diagram:
  summary: 'Samples, isolation and contacts when a rash looks like measles.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Measles' }]
  specialties: [Infectious diseases, Paediatrics, General practice]
  systems: [Immune system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [ukhsa-measles-2026/iso]
    iso: [ukhsa-measles-2026/iso]
    oral: [ukhsa-measles-2026/oral]
    when: [ukhsa-measles-2026/pcr]
    pcr: [ukhsa-measles-2026/pcr]
    late: [ukhsa-measles-2026/oral]
    con: [ukhsa-measles-2026/pri]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected measles' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Rash and fever that<br/>may be measles"] --> iso["Away from others until 4 full<br/>days after the rash starts"]
  iso --> oral["Oral fluid sample<br/>in every case"]
  oral --> when{"Rash for 6 days<br/>or less?"}
  when -->|yes| pcr["Mouth or throat swab for PCR;<br/>urgent if it changes<br/>care of contacts"]
  when -->|no| late["Oral fluid sample is useful<br/>up to 6 weeks"]
  pcr --> con["Find contacts: immunosuppressed,<br/>pregnant and infants first"]
  late --> con
```

Point at a box to see the recommendation behind it.

What contacts need is in [contact with measles](../measles-contact/).
