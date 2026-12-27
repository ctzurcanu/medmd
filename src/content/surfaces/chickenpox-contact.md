---
title: 'Contact with chickenpox or shingles'
license: ogl-3.0
diagram:
  summary: 'Who needs medicine after contact, in pregnancy or with a weak immune system.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chickenpox' }, { name: 'Shingles' }]
  specialties: [Infectious diseases, Obstetrics, General practice]
  systems: [Immune system, Skin]
  stages: [Prevention]
  patients: [Adults, Pregnant women]
  boxes:
    start: [ukhsa-varicella-pep-2026/exp]
    risk: [ukhsa-varicella-pep-2026/risk]
    none: [ukhsa-varicella-pep-2026/risk]
    preg: [ukhsa-varicella-pep-2026/preg]
    imm: [ukhsa-varicella-pep-2026/imm]
    lo: [ukhsa-varicella-pep-2026/preg, ukhsa-varicella-pep-2026/imm]
    av: [ukhsa-varicella-pep-2026/av, ukhsa-varicella-pep-2026/late]
    iv: [ukhsa-varicella-pep-2026/ivig]
    ok: [ukhsa-varicella-pep-2026/preg, ukhsa-varicella-pep-2026/imm]
    ill: [ukhsa-varicella-pep-2026/ill]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with chickenpox or shingles' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Significant contact with<br/>chickenpox or shingles"] --> risk{"At higher risk?"}
  risk -->|no| none["No prophylaxis"]
  risk -->|pregnant| preg["Past chickenpox or 2 vaccine<br/>doses? Otherwise test"]
  risk -->|immunosuppressed| imm["Test antibodies<br/>urgently"]
  preg --> lo{"Antibodies too low?"}
  imm --> lo
  lo -->|no| ok["No prophylaxis<br/>needed"]
  lo -->|yes| av["Aciclovir or valaciclovir,<br/>day 7 to 14 after contact"]
  av -->|cannot take it| iv["Immunoglobulin<br/>by vein"]
  av -->|rash appears| ill["Treatment dose; hospital<br/>if severe"]
```

Point at a box to see the recommendation behind it.

Too low means VZV IgG below 100 mIU/ml in pregnancy, and below 150 mIU/ml in people with a weak immune system. Newborns have [their own diagram](../chickenpox-contact-newborn/).
