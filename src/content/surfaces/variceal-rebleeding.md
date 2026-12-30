---
title: "Recurrent bleeding after control of varices"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Escalate recurrent bleeding according to the site after initially successful haemostasis."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Variceal bleeding"}]
  specialties: ["Gastroenterology", "Emergency medicine"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5270/variceal-rebleeding-1"]
    n1: ["ietsi-5270/variceal-rebleeding-2"]
    n2: ["ietsi-5270/variceal-rebleeding-3"]
    n3: ["ietsi-5270/variceal-rebleeding-4"]
    n4: ["ietsi-5270/variceal-rebleeding-5"]
    n5: ["ietsi-5270/variceal-rebleeding-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recurrent bleeding after control of varices" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Recurrent upper<br/>gastrointestinal haemorrhage<br/>after control of variceal<br/>bleeding"]
    n1["Provide emergency care and<br/>arrange urgent repeat endoscopy"]
    n2{"Where is the recurrent bleed?"}
    n3["Treat active bleeding with<br/>endoscopic band ligation or<br/>sclerotherapy"]
    n4["Attempt a second endoscopic<br/>haemostasis"]
    n5["If this fails, assess urgent<br/>portosystemic shunting or<br/>surgery according to expertise<br/>and availability"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Oesophageal varices"| n3
    n2 -->|"Gastric varices"| n4
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2024)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5270) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
