---
title: 'Chronic inflamed nerves (CIDP)'
license: cc-by-4.0
diagram:
  summary: 'Weakness that grows for over 8 weeks.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic inflammatory demyelinating polyneuropathy' }, { name: 'Multifocal motor neuropathy' }]
  specialties: [Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [dgn-neuropathies-2026/c-cidp]
    test: none
    kind: [dgn-neuropathies-2026/c-mot, dgn-neuropathies-2026/c-mmn]
    ivig: [dgn-neuropathies-2026/c-mmn, dgn-neuropathies-2026/c-mot]
    both: none
    ok: [dgn-neuropathies-2026/c-sc]
    keep: [dgn-neuropathies-2026/c-sc]
    next: [dgn-neuropathies-2026/c-efg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic inflamed nerves (CIDP)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Weak and numb legs and arms,<br/>worse for over 8 weeks"] --> test["Nerve conduction,<br/>spinal fluid, M protein"]
  test --> kind{"Only weakness,<br/>feeling normal?"}
  kind -->|yes| ivig["Immunoglobulin;<br/>no steroids"]
  kind -->|no| both["Immunoglobulin<br/>or corticosteroid"]
  ivig --> ok{"Stronger?"}
  both --> ok
  ok -->|yes| keep["Lowest dose that works; at home<br/>under the skin"]
  ok -->|no| next["Change between them; plasma exchange;<br/>efgartigimod"]
```

Point at a box to see the recommendation behind it.

Tests, first choice in the usual form and plasma exchange are general knowledge. Weakness that grows over days is another illness and an emergency.
