---
title: "Facial spread of an odontogenic infection"
license: cc-by-4.0
diagram:
  summary: "Coordinate urgent dental source control and surgical care for infection beyond the tooth."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Odontogenic infection"}]
  specialties: ["Dentistry", "Surgery"]
  systems: ["Teeth"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1826/odontogenic-facial-spread-1"]
    n1: ["ietsi-1826/odontogenic-facial-spread-2"]
    n2: ["ietsi-1826/odontogenic-facial-spread-3"]
    n3: ["ietsi-1826/odontogenic-facial-spread-4"]
    n4: ["ietsi-1826/odontogenic-facial-spread-5"]
    n5: ["ietsi-1826/odontogenic-facial-spread-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Facial spread of an odontogenic infection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Facial cellulitis or a<br/>cervicofacial abscess from a<br/>dental source requires urgent<br/>hospital assessment"]
    n1["Begin appropriate parenteral<br/>antibiotics and arrange removal<br/>of the responsible tooth with<br/>the surgical team"]
    n2{"Is there a cervicofacial<br/>abscess?"}
    n3["Arrange abscess drainage and<br/>surgical washout"]
    n4["Assess the need for<br/>decompression and washout with<br/>the surgical team"]
    n5["Manage drainage, continue<br/>antibiotics and monitor<br/>clinical and laboratory<br/>response"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"Facial cellulitis"| n4
    n3 --> n5
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2020)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1826) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
