---
title: 'Iron screening and routine supplements in US pregnancy care'
license: uspstf
diagram:
  summary: 'Two separate US evidence decisions about preventing adverse maternal and infant outcomes in pregnancy.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Iron deficiency' }, { name: 'Iron deficiency anaemia' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Blood]
  stages: [Screening, Prevention]
  patients: [Pregnant women]
  boxes:
    start: [uspstf-pregnancy-iron-2024/scope]
    special: [uspstf-pregnancy-iron-2024/scope]
    clinical: [uspstf-pregnancy-iron-2024/scope]
    purpose: [uspstf-pregnancy-iron-2024/screen, uspstf-pregnancy-iron-2024/supplement]
    test: [uspstf-pregnancy-iron-2024/screen]
    iron: [uspstf-pregnancy-iron-2024/supplement]
    individual: [uspstf-pregnancy-iron-2024/judgement]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Iron screening and routine supplements in US pregnancy care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pregnant adolescent or adult<br/>in US primary care"] --> special{"Symptoms, severe malnutrition<br/>or a disorder affecting iron needs?"}
  special -->|Yes| clinical(["Assess the specific clinical need"])
  special -->|No| purpose{"Preventive decision?"}
  purpose -->|Routine testing| test["Screening for deficiency or anaemia<br/>has an uncertain net benefit"]
  purpose -->|Routine iron| iron["Supplementation has an uncertain<br/>net effect on clinical outcomes"]
  test --> individual(["Use clinical judgement for<br/>each decision separately"])
  iron --> individual
```

The USPSTF does not advise withholding indicated testing or treatment. WHO addresses [how to test for anaemia](../pregnancy-anaemia-test/) and [preventive iron in pregnancy](../pregnancy-preventive-iron/) under a different framework.
