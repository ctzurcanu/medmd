---
title: "Planning multivessel PCI after a stable STEMI presentation"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use angiographic findings to plan which vessels to treat and whether to stage percutaneous coronary intervention (PCI)."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "ST-elevation myocardial infarction"}]
  specialties: ["Cardiology", "Emergency medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-2189/stemi-multivessel-pci-1"]
    n1: ["ietsi-2189/stemi-multivessel-pci-2"]
    n2: ["ietsi-2189/stemi-multivessel-pci-3"]
    n3: ["ietsi-2189/stemi-multivessel-pci-4"]
    n4: ["ietsi-2189/stemi-multivessel-pci-5"]
    n5: ["ietsi-2189/stemi-multivessel-pci-6"]
    n6: ["ietsi-2189/stemi-multivessel-pci-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning multivessel PCI after a stable STEMI presentation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Haemodynamically stable adult<br/>with STEMI undergoing PCI"]
    n1{"Does angiography show<br/>multivessel disease?"}
    n2["Treat the culprit lesion and<br/>assess other stenoses by<br/>angiography or fractional flow<br/>reserve"]
    n3["Plan PCI of severe obstructive<br/>non-culprit lesions before<br/>discharge from the initial<br/>admission"]
    n4["Choose one procedure or staged<br/>PCI based on clinical status,<br/>specialist judgement and<br/>available resources"]
    n5["Treat the culprit vessel"]
    n6["Arrange comprehensive cardiac<br/>rehabilitation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 --> n4
    n4 --> n6
    n5 --> n6
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2189) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
