---
title: 'Newborn in contact with chickenpox'
license: ogl-3.0
diagram:
  summary: 'What to give when the mother or someone else has chickenpox.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chickenpox' }]
  specialties: [Neonatology, Infectious diseases]
  systems: [Immune system, Skin]
  stages: [Prevention]
  patients: [Newborns]
  boxes:
    start: [ukhsa-varicella-pep-2026/risk]
    who: [ukhsa-varicella-pep-2026/n1, ukhsa-varicella-pep-2026/n2]
    mum: [ukhsa-varicella-pep-2026/n1]
    test: [ukhsa-varicella-pep-2026/n2]
    ok: [ukhsa-varicella-pep-2026/n2]
    av: [ukhsa-varicella-pep-2026/n3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Newborn in contact with chickenpox' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Newborn exposed<br/>to chickenpox"] --> who{"Who is ill?"}
  who -->|mother, 7 days before to<br/>7 days after birth| mum["Aciclovir by vein at once,<br/>and immunoglobulin,<br/>until day 21"]
  who -->|someone else, first<br/>7 days of life| test{"Mother immune by history<br/>or antibody test?"}
  test -->|yes| ok["No prophylaxis"]
  test -->|no| av["Antiviral by mouth from<br/>day 7, for 14 days"]
```

Point at a box to see the recommendation behind it.

When the mother herself is ill, no antibody test is needed. This rule is for chickenpox in the mother, not shingles.
