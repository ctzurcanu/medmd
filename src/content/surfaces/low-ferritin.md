---
title: "Interpreting ferritin when iron deficiency is suspected"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How infection, inflammation and age affect the threshold for low ferritin."
  topic: Blood
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Iron deficiency"}, {"name": "Iron deficiency anaemia"}]
  specialties: [Haematology, General practice]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Infants, Children, Adolescents, Adults, Older adults]
  boxes:
    screen: [who-ferritin-2020/4.1]
    inflamed: [who-ferritin-2020/1.1, who-ferritin-2020/1.2]
    well: [who-ferritin-2020/1.1]
    ill: [who-ferritin-2020/1.2]
    compare: [who-ferritin-2020/1.1, who-ferritin-2020/1.2]
    yes: [who-ferritin-2020/1.1, who-ferritin-2020/1.2]
    no: [who-ferritin-2020/1.1, who-ferritin-2020/1.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting ferritin when iron deficiency is suspected" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  screen["Assess inflammation alongside ferritin<br/>Where infection or inflammation is widespread,<br/>measure CRP and AGP as well"]
  screen --> inflamed{"Infection or inflammation present?"}
  inflamed -->|No, apparently healthy| well["Under 5 years · 12 µg/L<br/>5 years or older · 15 µg/L"]
  inflamed -->|Yes| ill["Consider higher limits<br/>Under 5 years · 30 µg/L<br/>5 years or older · 70 µg/L"]
  well --> compare{"Ferritin below the<br/>age-specific limit?"}
  ill --> compare
  compare -->|Yes| yes["Supports iron deficiency"]
  compare -->|No| no["This criterion for low ferritin<br/>is not met"]
```

For nonpregnant people. CRP is C-reactive protein and AGP is alpha-1-acid glycoprotein. Use this threshold method without applying a second correction for inflammation. See also [iron deficiency in pregnancy](../iron-deficiency-pregnancy/).
