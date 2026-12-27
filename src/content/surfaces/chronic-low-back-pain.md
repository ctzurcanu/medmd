---
title: "Chronic low back pain: care without surgery"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "What may be offered, and what is not used routinely."
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Low back pain }, { name: Chronic pain }]
  specialties: [General practice, Physiotherapy, Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults, Older adults]
  boxes:
    start: none
    plan: [who-lbp-2023/for]
    edu: [who-lbp-2023/for]
    hands: [who-lbp-2023/for]
    mind: [who-lbp-2023/for]
    drug: [who-lbp-2023/for]
    not: [who-lbp-2023/against]
    review: [who-lbp-2023/for]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chronic low back pain: care without surgery" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lumbar-spine, label: "Lumbar vertebrae", latin: "vertebrae lumbales", select: ["ZA:collection:Lumbar vertebrae"], view: back }
links:
  - { from: 'box:start', to: lumbar-spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with chronic primary low back pain"]
  plan["Agree on a plan together"]
  edu["Education, self-care and exercise"]
  hands["Spinal manipulation or massage"]
  mind["Cognitive behavioural therapy"]
  drug["Anti-inflammatory medicine (NSAID)"]
  not(["Not routinely: belts, traction, opioids"])
  review(["Review together"])
  start --> plan
  plan --> edu
  plan --> hands
  plan --> mind
  plan --> drug
  plan --> not
  edu --> review
  hands --> review
  mind --> review
  drug --> review
```
