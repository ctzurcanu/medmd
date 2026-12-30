---
title: "Confirming Helicobacter pylori eradication"
license: cc-by-4.0
diagram:
  summary: "Select a test of cure according to timing and the need for endoscopy."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Helicobacter pylori infection"}]
  specialties: ["Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1825/helicobacter-test-of-cure-1"]
    n1: ["ietsi-1825/helicobacter-test-of-cure-2"]
    n2: ["ietsi-1825/helicobacter-test-of-cure-3"]
    n3: ["ietsi-1825/helicobacter-test-of-cure-4"]
    n4: ["ietsi-1825/helicobacter-test-of-cure-5"]
    n5: ["ietsi-1825/helicobacter-test-of-cure-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Confirming Helicobacter pylori eradication" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Has it been at least 4 weeks<br/>since completing eradication<br/>therapy?"}
    n1["Arrange testing after the<br/>minimum interval and check test<br/>preparation"]
    n2{"Is upper endoscopy<br/>independently indicated?"}
    n3["Consider biopsy with<br/>histological examination"]
    n4["Use a carbon-13 urea breath<br/>test"]
    n5["If infection persists review<br/>previous antibiotics and plan a<br/>different regimen with the<br/>treating team"]
    n0 -->|"Yes"| n2
    n0 -->|"No"| n1
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2020)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1825) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
