---
title: 'Leishmaniasis'
license: cc-by-4.0
diagram:
  summary: 'Skin sores, or fever with a large spleen.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Leishmaniasis' }]
  specialties: [Infectious diseases, Dermatology]
  systems: [Skin, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    form: none
    vtest: [idsa-leish-2016/test, idsa-leish-2016/asy]
    vl: [idsa-leish-2016/vl, idsa-leish-2016/mil]
    ctest: [idsa-leish-2016/test]
    muc: [idsa-leish-2016/muc]
    ent: [idsa-leish-2016/muc, idsa-leish-2016/sys]
    cplx: [idsa-leish-2016/sys]
    sys: [idsa-leish-2016/sys, idsa-leish-2016/mil]
    loc: [idsa-leish-2016/obs]
    fu: [idsa-leish-2016/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Leishmaniasis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:vtest', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lived or travelled where<br/>sandflies carry it"] --> form{"What<br/>is seen?"}
  form -->|"fever for weeks, large spleen"| vtest["Antibody test; bone marrow<br/>or blood PCR; HIV test"]
  form -->|sore for weeks| ctest["Sample from the edge: microscope,<br/>culture, PCR for the species"]
  vtest --> vl["Liposomal amphotericin B;<br/>untreated it kills"]
  ctest --> muc{"Nose or mouth<br/>changed?"}
  muc -->|yes| ent["Ear, nose and throat doctor;<br/>treat the whole body"]
  muc -->|no| cplx{"Many, large, on the face<br/>or joints, weak immunity?"}
  cplx -->|yes| sys["Treat the whole body: antimony,<br/>miltefosine or amphotericin B"]
  cplx -->|no| loc["Wait, or heat, cold or<br/>injection into the sore"]
  sys --> fu["Look again for<br/>6–12 months"]
  loc --> fu
```

Point at a box to see the recommendation behind it.

Signs, the HIV test and local methods are general knowledge. The choice depends on the species and the country. To prevent it: nets and repellent.
