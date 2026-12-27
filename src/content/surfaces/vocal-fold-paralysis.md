---
title: 'One vocal fold does not move'
license: cc-by-nc-4.0
diagram:
  summary: 'Weak, breathy voice: cause and treatment.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vocal fold paralysis' }]
  specialties: [Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    cause: [kslpl-ufp-2020/img]
    img: [kslpl-ufp-2020/img]
    asp: none
    inj: [kslpl-ufp-2020/inj]
    voice: none
    nine: [kslpl-ufp-2020/rec, kslpl-ufp-2020/perm]
    fin: none
    perm: [kslpl-ufp-2020/perm, kslpl-ufp-2020/emg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'One vocal fold does not move' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Weak, breathy voice;<br/>one fold is still"] --> cause{"Clear cause, such as<br/>thyroid surgery?"}
  cause -->|no| img["CT from the skull<br/>to the chest"]
  cause -->|yes| asp{"Coughing on drinks, or voice<br/>needed soon?"}
  img --> asp
  asp -->|yes| inj["Injection to fill<br/>the fold"]
  asp -->|no| voice["Voice<br/>therapy"]
  inj --> nine{"Better after<br/>9–12 months?"}
  voice --> nine
  nine -->|yes| fin["No surgery"]
  nine -->|no| perm["Lasting surgery; earlier when the<br/>muscle test looks bad"]
```

Point at a box to see the recommendation behind it.

Noisy breathing means both folds may be affected: that is an emergency (general knowledge).
