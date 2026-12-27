---
title: 'Shingles (herpes zoster)'
license: cc-by-4.0
diagram:
  summary: 'Antivirals within 72 hours, and when to give them by vein.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Herpes zoster' }]
  specialties: [Dermatology, General practice]
  systems: [Skin, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ddg-zoster-2020/pain]
    comp: [ddg-zoster-2020/iv, ddg-zoster-2020/eye]
    iv: [ddg-zoster-2020/iv, ddg-zoster-2020/eye]
    early: [ddg-zoster-2020/who]
    late: [ddg-zoster-2020/late]
    kid: [ddg-zoster-2020/bri]
    oral: [ddg-zoster-2020/oral]
    bri: [ddg-zoster-2020/bri]
    symp: [ddg-zoster-2020/pain]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Shingles (herpes zoster)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Shingles: treat the pain"] --> comp{"Eye, ear, nerves or organs, widespread,<br/>or weak immunity?"}
  comp -->|yes| iv["Aciclovir by vein;<br/>specialist"]
  comp -->|no| early{"Rash began within<br/>72 hours?"}
  early -->|yes| kid{"Kidney<br/>impairment?"}
  early -->|no| late{"New vesicles<br/>still coming?"}
  late -->|yes| kid
  late -->|no| symp["Pain and skin care"]
  kid -->|no| oral["Antiviral by mouth<br/>for 7 days"]
  kid -->|yes| bri["Brivudine"]
```

Point at a box to see the recommendation behind it.

Brivudine is not used with weak immunity, or within 4 weeks of fluorouracil and similar medicines, because the interaction can be fatal.
