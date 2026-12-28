---
title: 'Could it be a viral haemorrhagic fever?'
license: ogl-3.0
diagram:
  summary: 'First steps for fever after travel or contact.'
  topic: Infections
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Viral haemorrhagic fever' }, { name: 'Ebola disease' }, { name: 'Lassa fever' }]
  specialties: [Infectious diseases, Emergency medicine]
  systems: [Immune system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ukhsa-vhf-2026/exp]
    risk: [ukhsa-vhf-2026/exp]
    low: [ukhsa-vhf-2026/low]
    iso: [ukhsa-vhf-2026/iso]
    mal: [ukhsa-vhf-2026/mal]
    ifs: [ukhsa-vhf-2026/ifs]
    res: [ukhsa-vhf-2026/pos, ukhsa-vhf-2026/late]
    pos: [ukhsa-vhf-2026/pos]
    neg: [ukhsa-vhf-2026/late]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Could it be a viral haemorrhagic fever?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Feverish illness"] --> risk{"In the past 21 days: contact<br/>with a case, or risk in<br/>an affected area?"}
  risk -->|no| low["Unlikely: malaria test,<br/>blood cultures"]
  risk -->|yes| iso["Side room; call the<br/>infection specialist"]
  iso --> mal["Urgent<br/>malaria test"]
  mal --> ifs["Discuss testing with the<br/>national fever service"]
  ifs --> res{"Haemorrhagic<br/>fever test?"}
  res -->|positive| pos["High-level isolation unit;<br/>public health action"]
  res -->|negative| neg["Local care; think again if not<br/>better after 72 hours"]
```

Point at a box to see the recommendation behind it.

The branches follow a condensed reading of the official chart, so the original comes first in real use. The fever service named in it is the one of the United Kingdom.
