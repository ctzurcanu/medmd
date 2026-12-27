---
title: "Tobacco in children and adolescents: prevention"
license: uspstf
diagram:
  summary: "Preventing the first use, and what is known about stopping."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Tobacco use disorder }]
  specialties: [Paediatrics, General practice]
  systems: [Respiratory system]
  stages: [Prevention]
  patients: [Children, Adolescents]
  boxes:
    start: none
    use: [uspstf-tobacco-youth-2020/prevent, uspstf-tobacco-youth-2020/stop]
    teach: [uspstf-tobacco-youth-2020/prevent]
    how: [uspstf-tobacco-youth-2020/how]
    unsure: [uspstf-tobacco-youth-2020/stop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tobacco in children and adolescents: prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:use', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child or adolescent under 18"]
  use{"Already uses tobacco or nicotine?"}
  teach["Education or brief counselling"]
  how(["In person, by telephone, by computer or in print"])
  unsure(["Evidence insufficient, no approved medicine: clinical judgement"])
  start --> use
  use -->|"no"| teach
  teach --> how
  use -->|"yes"| unsure
```
