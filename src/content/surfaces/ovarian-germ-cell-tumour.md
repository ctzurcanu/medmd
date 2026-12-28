---
title: 'Germ cell tumour of the ovary'
license: nci-text
diagram:
  summary: 'Girls and young women: cure and fertility.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Ovarian germ cell tumor' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women, Adolescents]
  boxes:
    start: none
    tor: none
    now: none
    mark: [nci-ovary-gct/a]
    op: [nci-ovary-gct/b, nci-ovary-gct/e]
    mal: [nci-ovary-gct/c]
    ok: [nci-ovary-gct/b]
    che: [nci-ovary-gct/c]
    rad: [nci-ovary-gct/d]
    fu: [nci-ovary-gct/a]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Germ cell tumour of the ovary' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Young woman with belly pain<br/>and a mass of the ovary"] --> tor{"Sudden<br/>strong pain?"}
  tor -->|yes| now["Twisted ovary possible:<br/>surgery today"]
  tor -->|no| mark["Pregnancy test, AFP, hCG, LDH,<br/>ultrasound"]
  now --> op["Remove only that ovary;<br/>keep womb and other ovary"]
  mark --> op
  op --> mal{"Malignant?"}
  mal -->|no| ok["Nothing more"]
  mal -->|yes| che["Mostly chemotherapy with<br/>platinum; high chance of cure"]
  che -->|not possible| rad["Radiation, only for<br/>dysgerminoma"]
  che --> fu["Markers<br/>regularly"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The twisted ovary, the pregnancy test and watching the markers are general knowledge.
