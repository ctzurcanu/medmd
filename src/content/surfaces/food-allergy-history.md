---
title: 'Reacts to a food: what to ask'
license: cc-by-4.0
diagram:
  summary: 'EATERS: exposure, allergen, timing, environment, reproducible, symptoms.'
  topic: Skin and allergy
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Food hypersensitivity' }]
  specialties: [Allergology, General practice, Paediatrics]
  systems: [Immune system, Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [safp-food-2022/first]
    e: [safp-food-2022/exp, safp-food-2022/all]
    r: [safp-food-2022/rep]
    no: [safp-food-2022/rep, safp-food-2022/diary]
    t: [safp-food-2022/time]
    ige: [safp-food-2022/sym]
    non: [safp-food-2022/sym]
    test: [safp-food-2022/test]
    elim: [safp-food-2022/diary, safp-food-2022/diet]
    diet: [safp-food-2022/diet]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Reacts to a food: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Reaction after food:<br/>story before tests"] --> e["Which food, how much, really eaten?<br/>Raw or cooked, where?"]
  e --> r{"Every time with<br/>this food?"}
  r -->|no| no["Allergy unlikely:<br/>diary for 14 days"]
  r -->|yes| t{"How soon?"}
  t -->|minutes to 2 hours| ige["Hives, swelling, vomiting, wheeze,<br/>collapse: IgE allergy"]
  t -->|up to 3 days| non["Eczema, diarrhoea, blood in stool, poor growth:<br/>other food allergy"]
  ige --> test["Skin or blood test for<br/>this food only"]
  non --> elim["Leave it out for a short time,<br/>then try again, guided"]
  test --> diet["Dietitian: leave out only<br/>what is needed"]
  elim --> diet
```

Point at a box to see the recommendation behind it.

The 2 hours and testing only the suspected food are general knowledge. See [food allergy](../food-allergy/) for treatment.
