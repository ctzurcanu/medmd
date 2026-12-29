---
title: 'Vomiting in attacks: what to ask'
license: us-government-work
diagram:
  summary: 'Same story each time, well in between.'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Vomiting' }, { name: 'Cyclic vomiting syndrome' }]
  specialties: [Gastroenterology, General practice, Paediatrics]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    same_: [niddk-cvs-2017/same]
    count_: [niddk-cvs-2017/adult]
    kid: [niddk-cvs-2017/child]
    mig_: [niddk-cvs-2017/mig]
    can: [niddk-cvs-2017/ask]
    rule_: [niddk-cvs-2017/rule]
    red: none
    em: none
    other: none
    trig: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vomiting in attacks: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:same_', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  red{"Blood or green vomit, severe headache,<br/>great belly pain, pregnant?"} -->|yes| em["Look for that<br/>cause today"]
  red -->|no| same_{"Attacks alike, and<br/>well in between?"}
  same_ -->|no| other["Food, medicines, infection,<br/>sugar, pregnancy"]
  same_ -->|"yes, adult"| count_["Three or more in a year,<br/>each under a week?"]
  same_ -->|"yes, child"| kid["Five in all, or three in 6 months?<br/>4 times an hour?"]
  count_ --> mig_["Migraine in you or<br/>in the family?"]
  kid --> mig_
  mig_ --> can["Cannabis? Hot showers<br/>make it better?"]
  can --> trig["What came before: stress,<br/>infection, period, no sleep?"]
  trig --> rule_["Blood, urine, picture of<br/>the belly; diary"]
  click other "/diagrams/diarrhoea-food-history"
  click mig_ "/diagrams/headache-history"
```

Point at a box to see the recommendation behind it.

The danger signs, hot showers and triggers are general knowledge.
