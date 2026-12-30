---
title: "Interpreting tests for vaginal discharge"
license: cdc-public-domain
diagram:
  summary: "How vaginal pH, microscopy and signs of inflammation guide further evaluation."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Vaginal discharge" }, { name: "Vaginitis" }]
  specialties: ["Gynaecology", "General practice"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Women", "Adolescents"]
  boxes:
    start: [cdc-vaginal-discharge-2021/vaginal-tests]
    office: [cdc-vaginal-discharge-2021/vaginal-tests]
    specific: [cdc-vaginal-discharge-2021/findings]
    cervix: [cdc-vaginal-discharge-2021/findings]
    negative: [cdc-vaginal-discharge-2021/limitations]
    inflammation: [cdc-vaginal-discharge-2021/noninfectious]
    noninfectious: [cdc-vaginal-discharge-2021/noninfectious]
    refer: [cdc-vaginal-discharge-2021/noninfectious]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting tests for vaginal discharge" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: vagina, label: "Vagina", select: ["TA98FEMALE:A09.1.04.001"], view: front }
      - { id: cervix, label: "Cervix", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:start', to: vagina, type: shown-on-body }
  - { from: 'box:cervix', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vaginal discharge or irritation"]
  office["Assess vaginal pH and microscopy when available"]
  specific["Look for clue cells, trichomonads or yeast"]
  cervix["White cells without yeast or trichomonads may indicate cervicitis"]
  negative["Use further tests if microscopy is inconclusive"]
  inflammation{"Inflammation without a vaginal pathogen?"}
  noninfectious["Consider irritation, allergy or mechanical causes"]
  refer["Consider specialist review for persistent unexplained symptoms"]
  start --> office
  office --> specific
  office --> cervix
  specific --> negative
  negative --> inflammation
  inflammation -->|Yes| noninfectious
  noninfectious --> refer
```

A pH above 4.5 often accompanies bacterial vaginosis or trichomoniasis. A normal pH does not exclude trichomoniasis. Negative microscopy can miss trichomoniasis and yeast. Use laboratory testing when office testing is unavailable or uncertain.
