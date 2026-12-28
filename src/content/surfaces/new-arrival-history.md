---
title: 'A patient new in the country: what to ask'
license: ogl-3.0
diagram:
  summary: 'Interpreter first, then journey, home and health.'
  topic: Infections
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Transients and migrants' }]
  specialties: [General practice]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults, Children]
  boxes:
    start: [ohid-migrant-2021/lang]
    int: [ohid-migrant-2021/lang]
    safe: [ohid-migrant-2021/traum]
    back: [ohid-migrant-2021/back]
    heal: [ohid-migrant-2021/heal]
    scr: [ohid-migrant-2021/heal]
    soc: [ohid-migrant-2021/soc]
    harm: [ohid-migrant-2021/traum]
    sup: [ohid-migrant-2021/traum]
    plan: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A patient new in the country: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Same<br/>language?"} -->|no| int["Professional interpreter,<br/>not the child or a relative"]
  start -->|yes| safe["Explain confidentiality;<br/>they may skip any question"]
  int --> safe
  safe --> back["Born where, lived where, since when here,<br/>was it a choice, travel plans?"]
  back --> heal["Illnesses, medicines, vaccines, teeth,<br/>eyes, food, contraception"]
  heal --> scr["Tests by country: tuberculosis, hepatitis,<br/>HIV, parasites, blood disorders"]
  scr --> soc["Housing, money, school, support,<br/>discrimination?"]
  soc --> harm{"Signs of violence, torture,<br/>trafficking?"}
  harm -->|yes| sup["Slowly and without pressure;<br/>specialised help"]
  harm -->|no| plan["Vaccines to catch up, explain<br/>how care works here"]
  sup --> plan
```

Point at a box to see the recommendation behind it.

Who may interpret, the tests by country and the last step are general knowledge.
