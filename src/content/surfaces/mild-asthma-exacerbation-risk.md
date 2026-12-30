---
title: "Exacerbation risk and starting inhaled steroids in mild asthma"
license: cc-by-4.0
diagram:
  summary: "Check risk even when symptoms are infrequent in an adult starting treatment or using only a short-acting reliever."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Asthma" }]
  specialties: [Pulmonology, General practice]
  systems: [Respiratory system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ar-mild-asthma-2022/r02]
    frequent: [ar-mild-asthma-2022/r02]
    initiate: [ar-mild-asthma-2022/r02]
    risk: [ar-mild-asthma-2022/risks]
    choose: [ar-mild-asthma-2022/r03]
    preferred: [ar-mild-asthma-2022/r03]
    alternative: [ar-mild-asthma-2022/r03]
    review: [ar-mild-asthma-2022/r04]
    overuse: [ar-mild-asthma-2022/r04]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Exacerbation risk and starting inhaled steroids in mild asthma" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with mild asthma<br/>New treatment or only a<br/>short-acting beta agonist"] --> frequent{"Symptoms at least<br/>3 times a month?"}
  frequent -->|yes| initiate["Start inhaled corticosteroid therapy"]
  frequent -->|no| risk{"Exacerbation risk factors<br/>even with few symptoms?"}
  risk -->|yes| initiate
  initiate --> choose["Discuss inhaler options,<br/>adherence, costs and preferences"]
  choose --> preferred["Panel preference<br/>Daily low-dose steroid plus<br/>short-acting reliever"]
  choose --> alternative["Alternative<br/>As-needed steroid combination<br/>with formoterol or a short-acting beta agonist"]
  preferred --> review["Follow up actively<br/>Check reliever overuse"]
  alternative --> review
  review -->|overuse| overuse["Assess the need to step up"]
```

Point at a box to see its supporting recommendation.

This covers the positive indications for starting an inhaled steroid in Argentina’s mild asthma guideline. Risks include previous severe attacks, high reliever use, smoking and raised blood eosinophils. See [acute asthma in adults](../asthma-attack-adults/) for an attack.
