---
title: 'Cancer of the oesophagus: treatment by stage'
license: cc-by-4.0
diagram:
  summary: 'Which stage gets surgery first, last or not at all.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Oesophageal cancer' }]
  specialties: [Oncology, Gastroenterology, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    st: none
    er: [jes-2022/er]
    s1: [jes-2022/one]
    pre: [jes-2022/pre]
    op: [jes-2022/pre]
    crt: [jes-2022/iva]
    sal: [jes-2022/sal]
    med: [jes-2022/ivb]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the oesophagus: treatment by stage' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:start', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Oesophageal cancer:<br/>staging"] --> st{"Stage?"}
  st -->|only the lining| er["Remove by endoscopy;<br/>steroids against narrowing"]
  st -->|I| s1["Surgery, or<br/>chemoradiotherapy"]
  st -->|II–III| pre["Three chemotherapy<br/>medicines first"]
  pre --> op["Surgery"]
  st -->|IVA, cannot<br/>be removed| crt["Chemoradiotherapy"]
  crt -->|some left| sal["Rescue surgery,<br/>if possible"]
  st -->|IVB, spread| med["Medicines"]
```

Point at a box to see the recommendation behind it.

In Japan most of these tumours are squamous cell cancers. For adenocarcinoma, common in Europe, other plans are used.
