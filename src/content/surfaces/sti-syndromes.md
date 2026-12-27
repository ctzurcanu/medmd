---
title: 'Sexually transmitted infections without lab tests'
license: cc-by-4.0
diagram:
  summary: 'Treating discharge and ulcers by syndrome.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Urethral discharge' }, { name: 'Vaginal discharge' }, { name: 'Genital ulcer' }]
  specialties: [General practice, Infectious diseases]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [sahcs-sti-2022/syn]
    what: [sahcs-sti-2022/syn]
    mud: [sahcs-sti-2022/mud]
    vds: [sahcs-sti-2022/vds]
    cand: [sahcs-sti-2022/cand]
    az: [sahcs-sti-2022/cand]
    gud: [sahcs-sti-2022/gud]
    preg: [sahcs-sti-2022/doxy]
    back: [sahcs-sti-2022/syn]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sexually transmitted infections without lab tests' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Symptoms, and no<br/>laboratory test at hand"] --> what{"Which syndrome?"}
  what -->|urethral discharge| mud["Ceftriaxone and<br/>azithromycin, once"]
  what -->|vaginal discharge| vds["Ceftriaxone and azithromycin once,<br/>and metronidazole 7 days"]
  what -->|genital ulcer| gud["Aciclovir and one dose of<br/>benzathine benzylpenicillin"]
  vds --> cand{"Signs of<br/>candidiasis?"}
  cand -->|yes| az["Add clotrimazole<br/>or miconazole"]
  cand -->|no| back
  az --> back["Come back if<br/>symptoms persist"]
  mud --> back
  gud --> preg["No penicillin: doxycycline 14 days,<br/>but not in pregnancy"]
  gud --> back
```

Point at a box to see the recommendation behind it.

Made for southern African primary care. Testing, where available, is better than treating by syndrome. Metronidazole is avoided in the first trimester.
