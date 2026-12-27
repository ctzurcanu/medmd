---
title: 'Bacteria resistant to carbapenems'
license: cc-by-4.0
diagram:
  summary: 'The enzyme decides the antibiotic.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Antimicrobial resistance' }]
  specialties: [Infectious diseases, Intensive care]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    inf: none
    iso: none
    enz: none
    kpc: [cre-2025/kpc]
    mbl: [cre-2025/mbl]
    oxa: [cre-2025/oxa]
    none: [cre-2025/poly, cre-2025/last]
    src: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bacteria resistant to carbapenems' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Enterobacteria that resist<br/>carbapenems"] --> inf{"Truly ill<br/>from it?"}
  inf -->|no| iso["No antibiotic;<br/>gloves, single room"]
  inf -->|yes| enz{"Which<br/>enzyme?"}
  enz -->|KPC| kpc["Ceftazidime-<br/>avibactam"]
  enz -->|"NDM or VIM"| mbl["Ceftazidime-avibactam<br/>with aztreonam"]
  enz -->|OXA-48| oxa["Ceftazidime-<br/>avibactam"]
  enz -->|"new medicines<br/>not available"| none["Polymyxin, only<br/>combined"]
  kpc --> src["Remove the source; ask an<br/>infection specialist"]
  mbl --> src
  oxa --> src
  none --> src
```

Point at a box to see the recommendation behind it.

Carriers without illness, isolation and removing the source are general knowledge.
