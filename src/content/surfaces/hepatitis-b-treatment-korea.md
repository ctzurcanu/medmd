---
title: 'Hepatitis B treatment: the Korean way'
license: cc-by-nc-3.0
diagram:
  summary: 'Liver scars decide first, then virus and ALT.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hepatitis B' }]
  specialties: [Gastroenterology, Infectious diseases]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    dec: [kasl-hbv-2025/dec]
    now: [kasl-hbv-2025/dec]
    cir: [kasl-hbv-2025/comp]
    dna: [kasl-hbv-2025/comp]
    high: [kasl-hbv-2025/uln]
    treat: [kasl-hbv-2025/goal, kasl-hbv-2025/ent]
    chk: none
    fu: [kasl-hbv-2025/goal]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hepatitis B treatment: the Korean way' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Hepatitis B for over 6 months:<br/>DNA, ALT, state of the liver"] --> dec{"Water in the belly, jaundice<br/>or confusion?"}
  dec -->|yes| now["Treat at once, for life;<br/>transplant centre"]
  dec -->|no| cir{"Cirrhosis?"}
  cir -->|yes| dna{"DNA<br/>found?"}
  cir -->|no| high{"High DNA with raised ALT<br/>or liver damage?"}
  dna -->|yes| treat["Entecavir or tenofovir"]
  high -->|yes| treat
  dna -->|no| chk["Check every<br/>3–6 months"]
  high -->|no| chk
  treat --> fu["Goal: no DNA found; ultrasound<br/>for liver cancer goes on"]
  now --> fu
```

Point at a box to see the recommendation behind it.

Do not stop alone: the hepatitis can flare. Names of the medicines, intervals and ultrasound are general knowledge. Test and vaccinate the family.
