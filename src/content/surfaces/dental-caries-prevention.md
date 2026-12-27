---
title: "Tooth decay in young children: prevention"
license: uspstf
diagram:
  summary: "Fluoride for children under 5, by water supply and teeth."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Dental caries }]
  specialties: [Paediatrics, General practice, Dentistry]
  systems: [Digestive system]
  stages: [Prevention]
  patients: [Children]
  boxes:
    start: none
    teeth: [uspstf-caries-2021/varnish]
    varnish: [uspstf-caries-2021/varnish, uspstf-caries-2021/how]
    wait: [uspstf-caries-2021/varnish]
    water: [uspstf-caries-2021/oral]
    drops: [uspstf-caries-2021/oral]
    none: [uspstf-caries-2021/oral]
    check: [uspstf-caries-2021/screen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tooth decay in young children: prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: "Teeth", latin: "dentes", select: ["ZA:collection:Teeth"], view: front }
links:
  - { from: 'box:varnish', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child under 5"]
  teeth{"First teeth out?"}
  varnish(["Fluoride varnish, about every 6 months"])
  wait["Start varnish when the first tooth comes out"]
  water{"6 months or older, and water under 0.6 ppm fluoride?"}
  drops(["Prescribe oral fluoride"])
  none(["No oral fluoride"])
  check(["Routine screening for decay: evidence insufficient"])
  start --> teeth
  start --> water
  start --> check
  teeth -->|"yes"| varnish
  teeth -->|"no"| wait
  wait --> varnish
  water -->|"yes"| drops
  water -->|"no"| none
```
