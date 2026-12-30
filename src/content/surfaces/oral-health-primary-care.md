---
title: 'Oral health in primary care from age five'
license: uspstf
diagram:
  summary: 'How age, symptoms and the care setting affect decisions about oral screening and preventive services.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Dental caries' }, { name: 'Periodontal disease' }]
  specialties: [General practice, Dentistry]
  systems: [Teeth]
  stages: [Screening, Prevention]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [uspstf-oral-adults-2023/scope, uspstf-oral-youth-2023/scope]
    symptoms: [uspstf-oral-adults-2023/scope, uspstf-oral-youth-2023/scope]
    manage: [uspstf-oral-adults-2023/scope, uspstf-oral-youth-2023/scope]
    age: [uspstf-oral-adults-2023/scope, uspstf-oral-youth-2023/scope]
    child: none
    teens: [uspstf-oral-youth-2023/scope]
    adults: [uspstf-oral-adults-2023/scope]
    review: [uspstf-oral-youth-2023/screen, uspstf-oral-youth-2023/prevent]
    adultreview: [uspstf-oral-adults-2023/screen, uspstf-oral-adults-2023/prevent]
    decide: [uspstf-oral-adults-2023/choice, uspstf-oral-youth-2023/choice]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Oral health in primary care from age five' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:teens', to: teeth, type: shown-on-body }
  - { from: 'box:adults', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Oral care during a nondental<br/>primary care visit"] --> symptoms{"Oral symptoms or a<br/>known dental problem?"}
  symptoms -->|Yes| manage(["Address the presenting problem"])
  symptoms -->|No| age{"Age in years?"}
  age -->|Under 5| child(["Use early childhood<br/>tooth decay prevention"])
  age -->|5 to 17| teens["Consider tooth decay and<br/>other oral conditions"]
  age -->|18 or older| adults["Consider tooth decay<br/>and periodontal disease"]
  teens --> review["Evidence insufficient for routine<br/>screening and preventive services"]
  adults --> adultreview["Evidence insufficient for both<br/>services in adult primary care"]
  review --> decide(["Judge the need for each<br/>service individually"])
  adultreview --> decide
  click child "/diagrams/dental-caries-prevention"
```

The two evidence questions concern a clinician looking for disease and a clinician providing preventive care. Neither statement assesses the value of visits to a dental professional.
