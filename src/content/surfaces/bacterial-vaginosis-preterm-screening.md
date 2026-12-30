---
title: 'Bacterial vaginosis screening to prevent preterm birth'
license: uspstf
diagram:
  summary: 'The screening decision in pregnancy depends on symptoms and the likelihood of preterm delivery.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Bacterial vaginosis' }, { name: 'Preterm birth' }]
  specialties: [General practice, Obstetrics]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Pregnant women]
  boxes:
    start: [uspstf-pregnancy-bv-2020/scope]
    symptoms: [uspstf-pregnancy-bv-2020/scope]
    assess: none
    risk: [uspstf-pregnancy-bv-2020/risk]
    high: [uspstf-pregnancy-bv-2020/avoid, uspstf-pregnancy-bv-2020/uncertain]
    avoid: [uspstf-pregnancy-bv-2020/avoid]
    gap: [uspstf-pregnancy-bv-2020/uncertain]
    weigh: [uspstf-pregnancy-bv-2020/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bacterial vaginosis screening to prevent preterm birth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: vagina, label: Vagina, select: ['TA98FEMALE:A09.1.04.001'], view: front }
links:
  - { from: 'box:symptoms', to: vagina, type: shown-on-body }
  - { from: 'box:avoid', to: vagina, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnant patient"] --> symptoms{"Vaginal symptoms?"}
  symptoms -->|Yes| assess(["Evaluate the symptoms"])
  symptoms -->|No| risk["Review previous preterm births,<br/>cervical insufficiency and other risks"]
  risk --> high{"Increased risk of<br/>preterm delivery?"}
  high -->|No| avoid(["Do not screen for bacterial<br/>vaginosis for this purpose"])
  high -->|Yes| gap["Net benefit of screening<br/>is uncertain"]
  gap --> weigh(["Consider adverse effects of<br/>antibiotics after a positive test"])
  click assess "/diagrams/vaginal-discharge-assessment"
```

A history of preterm birth changes the strength of the evidence for this decision. It does not establish that screening improves outcomes. See [symptomatic bacterial vaginosis](../bacterial-vaginosis/).
