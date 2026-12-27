---
title: 'Tooth infection in children: antibiotics or not'
license: cc-by-4.0
diagram:
  summary: 'Treating the tooth comes first; antibiotics are for general signs.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dental abscess' }, { name: 'Pulpitis' }, { name: 'Tooth avulsion' }]
  specialties: [Dentistry, Paediatrics]
  systems: [Teeth]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    what: none
    avul: [eapd-antibiotics-2025/avul]
    sys: [eapd-antibiotics-2025/pulp, eapd-antibiotics-2025/sys]
    no: [eapd-antibiotics-2025/pulp, eapd-antibiotics-2025/soon]
    fast: [eapd-antibiotics-2025/hosp]
    hosp: [eapd-antibiotics-2025/hosp]
    abx: [eapd-antibiotics-2025/sys, eapd-antibiotics-2025/pen]
    rev: [eapd-antibiotics-2025/pen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tooth infection in children: antibiotics or not' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, latin: 'dentes', select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with a<br/>tooth problem"] --> what{"What happened?"}
  what -->|permanent tooth knocked out and put back| avul["No antibiotics by mouth<br/>as routine"]
  what -->|pain or abscess| sys{"Fever, spreading swelling<br/>or lymph nodes?"}
  sys -->|no| no["Treat the tooth soon;<br/>no antibiotics"]
  sys -->|yes| fast{"Spreading fast?"}
  fast -->|yes| hosp["Hospital, treatment<br/>into a vein"]
  fast -->|no| abx["Drain or remove the cause, with<br/>a penicillin up to 5 days"]
  abx --> rev["Review after<br/>2 to 3 days"]
```

Point at a box to see the recommendation behind it.

Children at high risk of endocarditis have their own rules before dental treatment.
