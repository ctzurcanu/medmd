---
title: "Social skills and anxiety in autistic children"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How to adapt sessions, include practice with peers and address anxiety."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Autism spectrum disorder" }, { name: "Anxiety disorders" }]
  specialties: [Paediatrics, Psychiatry]
  systems: [Nervous system, Mental health]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [who-mhgap-2023/CAMH3.1]
    plan: [who-mhgap-2023/CAMH3.1-access]
    social: [who-mhgap-2023/CAMH3.1]
    format_: [who-mhgap-2023/CAMH3.1-practice]
    peer: [who-mhgap-2023/CAMH3.1-practice]
    practice: [who-mhgap-2023/CAMH3.1-practice]
    anxiety: [who-mhgap-2023/CAMH3.2]
    therapy: [who-mhgap-2023/CAMH3.2, who-mhgap-2023/CAMH3.2-access]
    change_: [who-mhgap-2023/CAMH3.1-access]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Social skills and anxiety in autistic children" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child or adolescent with autism"] --> plan["Choose support together.<br/>Adapt sessions with pictures,<br/>breaks or a carer’s help"]
  plan --> social["Offer social skills training and<br/>developmental behavioural support"]
  social --> format_{"How will they practise<br/>social skills?"}
  format_ -->|with others| peer["Use a group or involve peers"]
  format_ -->|one to one| practice["Arrange practice with peers<br/>as well as individual teaching"]
  peer --> anxiety{"Anxiety as well?"}
  practice --> anxiety
  anxiety -->|yes| therapy["Offer cognitive behavioural therapy<br/>adapted to the young person"]
  anxiety -->|no| change_["Plan extra support for transitions<br/>such as starting a new school"]
  therapy --> change_
```

Point at a box to see its supporting recommendation.

For recognition in younger children, see [early signs of autism](../early-signs-autism/).
