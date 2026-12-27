---
title: 'Care for people who inject drugs'
license: cc-by-4.0
diagram:
  summary: 'Staying alive and healthy, without conditions.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Drug use' }]
  specialties: [Addiction medicine, Infectious diseases]
  systems: [Nervous system, Blood]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [sahcs-pwid-2020/resp]
    od: [sahcs-pwid-2020/nal]
    nal: [sahcs-pwid-2020/nal]
    clean: [sahcs-pwid-2020/ns]
    opi: [sahcs-pwid-2020/ost]
    sub: [sahcs-pwid-2020/ost]
    hiv: none
    art: none
    prep: [sahcs-pwid-2020/prep]
    hep: [sahcs-pwid-2020/hep]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Care for people who inject drugs' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person who injects drugs:<br/>welcome without conditions"] --> od{"Not waking,<br/>hardly breathing?"}
  od -->|yes| nal["Naloxone, breaths,<br/>ambulance"]
  od -->|no| clean["Enough new needles, naloxone to<br/>take home; look at the skin"]
  clean --> opi{"Uses heroin or<br/>other opioids?"}
  opi -->|yes| sub["Offer methadone or<br/>buprenorphine"]
  opi -->|no| hiv{"HIV test?"}
  sub --> hiv
  hiv -->|positive| art["HIV treatment<br/>now"]
  hiv -->|negative| prep["Offer PrEP; PEP<br/>after a risk"]
  art --> hep["Hepatitis B and C: test,<br/>vaccinate, treat"]
  prep --> hep
```

Point at a box to see the recommendation behind it.

The emergency box is general knowledge. See [opioid overdose](../opioid-overdose/).
