---
title: 'Cytomegalovirus in pregnancy'
license: cc-by-4.0
diagram:
  summary: 'Who to test, when to treat, what to check in the baby.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cytomegalovirus infection' }]
  specialties: [Obstetrics, Infectious diseases, Neonatology]
  systems: [Reproductive system, Immune system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Pregnant women, Newborns]
  boxes:
    start: [cmv-2024/test, cmv-2024/hyg]
    res: [cmv-2024/prim]
    rep: [cmv-2024/test]
    old: [cmv-2024/prim]
    val: [cmv-2024/val]
    amn: [cmv-2024/amn]
    ok: [cmv-2024/neg]
    us: [cmv-2024/pos]
    nb: [cmv-2024/new, cmv-2024/tre]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cytomegalovirus in pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["First trimester:<br/>CMV antibodies"] --> res{"Result?"}
  res -->|negative| rep["Repeat every 4 weeks until<br/>14–16 weeks; hygiene"]
  res -->|old infection| old["No more tests"]
  res -->|new infection| val["Valaciclovir 2 g<br/>4 times a day"]
  val --> amn{"Amniocentesis from<br/>17 weeks: CMV?"}
  amn -->|no| ok["Reassure"]
  amn -->|yes| us["Ultrasound and MRI"]
  us --> nb["Test the newborn; valganciclovir with<br/>brain signs or hearing loss"]
```

Point at a box to see the recommendation behind it.

The virus comes mostly from the saliva and urine of small children: wash hands and do not share cutlery. Newborns of all mothers with a new infection are tested.
