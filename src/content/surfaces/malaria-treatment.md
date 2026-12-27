---
title: "Malaria: test, uncomplicated and severe"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Test before treatment, combinations for falciparum malaria, and artesunate when severe."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Malaria, falciparum" }]
  specialties: [Infectious diseases, General practice, Emergency medicine, Paediatrics]
  systems: [Blood, Digestive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults, Children, Pregnant women]
  boxes:
    start: [who-malaria-2025/test]
    sev: [who-malaria-2025/severe]
    art: [who-malaria-2025/severe]
    oral: [who-malaria-2025/severe]
    three: [who-malaria-2025/severe]
    late: [who-malaria-2025/late]
    rdt: [who-malaria-2025/test]
    other: [who-malaria-2025/test]
    fal: [who-malaria-2025/act]
    viv: none
    tri: [who-malaria-2025/first]
    act: [who-malaria-2025/act]
    act1: [who-malaria-2025/first]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Malaria: test, uncomplicated and severe" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", latin: "hepar", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:act', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever and possible malaria"]
  sev{"Signs of severe malaria?"}
  art["Artesunate by vein or muscle for at least 24 hours"]
  oral{"Can take medicine by mouth?"}
  three["Then 3 days of a combination"]
  late(["Watch for late anaemia"])
  rdt{"Microscopy or rapid test positive?"}
  other(["Look for another cause"])
  fal{"Falciparum?"}
  viv(["Other species: not drawn yet"])
  tri{"First trimester of pregnancy?"}
  act(["One of six artemisinin-based combinations"])
  act1(["A combination without sulfadoxine-pyrimethamine or pyronaridine"])
  start --> sev
  sev -->|"yes"| art
  art --> oral
  oral -->|"no"| art
  oral -->|"yes"| three
  three --> late
  sev -->|"no"| rdt
  rdt -->|"no"| other
  rdt -->|"yes"| fal
  fal -->|"no"| viv
  fal -->|"yes"| tri
  tri -->|"yes"| act1
  tri -->|"no"| act
```
