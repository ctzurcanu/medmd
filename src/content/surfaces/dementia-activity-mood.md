---
title: "Activity, thinking and mood in dementia"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Planning exercise, choosing cognitive support and addressing mild or moderate depression."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Dementia" }, { name: "Depression" }]
  specialties: [Geriatrics, Neurology, Psychiatry, General practice]
  systems: [Nervous system, Mental health]
  stages: [Treatment, Follow-up]
  patients: [Adults, Older people]
  boxes:
    start: [who-mhgap-2023/DEM3-review]
    move_: [who-mhgap-2023/DEM3.1]
    mind: [who-mhgap-2023/DEM3.2]
    mood: [who-mhgap-2023/DEM2]
    fit: [who-mhgap-2023/DEM2-access]
    options: [who-mhgap-2023/DEM2]
    review: [who-mhgap-2023/DEM3-review]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Activity, thinking and mood in dementia" }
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
  start["Person with dementia.<br/>Choose activities together to match<br/>their abilities and preferences"]
  start --> move_["Offer exercise for over 12 weeks.<br/>Plan 30–45 minutes per session,<br/>3 or 4 times a week"]
  start --> mind["Consider cognitive stimulation,<br/>cognitive training or cognitive<br/>behavioural therapy"]
  start --> mood{"Mild or moderate<br/>depression too?"}
  mood -->|yes| fit["Have a clinician assess which<br/>psychological approaches are feasible"]
  fit --> options["Consider counselling, behavioural<br/>activation, interpersonal or cognitive<br/>behavioural therapy"]
  mood -->|no depression| review["Review regularly and adapt activities<br/>as needs and abilities change"]
  move_ --> review
  mind --> review
  options --> review
```

Point at a box to see its supporting recommendation.

The depression branch applies only to mild or moderate depression. WHO advises against antidepressants as the first option in that setting. Severe depression falls outside this diagram. See also [support for carers](../dementia-carer-support/).
