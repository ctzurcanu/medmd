---
title: 'Diarrhoea and vomiting: what to ask'
license: cdc-public-domain
diagram:
  summary: 'What was eaten, who else is ill, where were you?'
  topic: Infections
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Foodborne diseases' }, { name: 'Diarrhea' }]
  specialties: [Infectious diseases, General practice]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    nerve: [cdc-foodborne-2004/warn]
    bot: [cdc-foodborne-2004/warn]
    food: [cdc-foodborne-2004/food]
    who: [cdc-foodborne-2004/who]
    rep: [cdc-foodborne-2004/rep]
    warn: [cdc-foodborne-2004/warn]
    test: [cdc-foodborne-2004/cult, cdc-foodborne-2004/par]
    home: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diarrhoea and vomiting: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Diarrhoea or vomiting: since when,<br/>how often, blood, fever?"] --> nerve{"Double vision, weak,<br/>trouble speaking?"}
  nerve -->|yes| bot["Emergency: think<br/>of botulism"]
  nerve -->|no| food["Raw eggs, meat, shellfish, raw milk,<br/>home-canned food?"]
  food --> who{"Others ill<br/>as well?"}
  who -->|yes| rep["Tell the health<br/>authority"]
  who -->|no| warn{"Blood, fever, dry, severe pain, many days,<br/>very young or old, weak immunity?"}
  rep --> warn
  warn -->|yes| test["Stool culture; after travel or<br/>long illness also parasites"]
  warn -->|no| home["Drink enough;<br/>come back if worse"]
```

Point at a box to see the recommendation behind it.

Botulism by name and advice for mild illness are general knowledge. Ask also about recent antibiotics.
