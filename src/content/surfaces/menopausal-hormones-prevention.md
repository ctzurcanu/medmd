---
title: 'Menopausal hormones for chronic disease prevention'
license: uspstf
diagram:
  summary: 'Distinguish long-term prevention after natural menopause from treatment of hot flushes, vaginal dryness or premature ovarian insufficiency.'
  topic: 'Hormones'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Menopause' }, { name: 'Chronic disease prevention' }]
  specialties: [General practice, Gynaecology]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [uspstf-menopausal-therapy-2022/scope]
    why: [uspstf-menopausal-therapy-2022/scope]
    symptoms: none
    special: [uspstf-menopausal-therapy-2022/scope]
    separate: [uspstf-menopausal-therapy-2022/scope]
    womb: [uspstf-menopausal-therapy-2022/both, uspstf-menopausal-therapy-2022/single]
    single: [uspstf-menopausal-therapy-2022/single, uspstf-menopausal-therapy-2022/harm]
    combined: [uspstf-menopausal-therapy-2022/both, uspstf-menopausal-therapy-2022/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Menopausal hormones for chronic disease prevention' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: womb, label: Uterus, select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:womb', to: womb, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Considering menopausal hormones"] --> why{"Reason for treatment?"}
  why -->|Symptoms| symptoms(["Assess menopausal symptoms"])
  why -->|Primary prevention| special{"Premature or surgically<br/>induced menopause?"}
  special -->|Yes| separate(["Use separate clinical guidance"])
  special -->|No| womb{"Previous hysterectomy?"}
  womb -->|Yes| single(["Do not use systemic oestrogen<br/>alone for this purpose"])
  womb -->|No| combined(["Do not use combined systemic<br/>hormones for this purpose"])
  click symptoms "/diagrams/menopause"
```

Removal of the uterus does not necessarily cause surgical menopause. The trials found increased stroke risk with both regimens. Local vaginal treatment and [premature ovarian insufficiency](../premature-ovarian-insufficiency/) are separate questions.
