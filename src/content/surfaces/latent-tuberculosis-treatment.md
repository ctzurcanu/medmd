---
title: "Latent tuberculosis: treatment"
license: cdc-public-domain
diagram:
  summary: "Short courses first, when to use isoniazid alone, and monitoring of the liver."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Latent tuberculosis }]
  specialties: [Infectious diseases, Pulmonology, General practice]
  systems: [Respiratory system, Digestive system]
  stages: [Treatment, Follow-up]
  patients: [Adults, Children]
  boxes:
    start: none
    base: [cdc-ltbi-2025/base]
    rif: [cdc-ltbi-2025/long]
    long: [cdc-ltbi-2025/long]
    inh: [cdc-ltbi-2025/4r]
    r4: [cdc-ltbi-2025/4r]
    hp: [cdc-ltbi-2025/3hp-not]
    w3: [cdc-ltbi-2025/short]
    d3: [cdc-ltbi-2025/short]
    monitor: [cdc-ltbi-2025/monitor]
    stop: [cdc-ltbi-2025/monitor]
    done: [cdc-ltbi-2025/monitor]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Latent tuberculosis: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
      - { id: liver, label: "Liver", latin: "hepar", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:base', to: liver, type: shown-on-body }
  - { from: 'box:monitor', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Latent tuberculosis, active disease ruled out"]
  base["Liver tests first when at risk"]
  rif{"Can take a rifamycin?"}
  long["Isoniazid every day for 6 or 9 months"]
  inh{"Can take isoniazid?"}
  r4["Rifampin every day for 4 months"]
  hp{"Under 2, pregnant, resistant contact, or HIV drugs that interact?"}
  w3["Isoniazid and rifapentine weekly for 3 months, or another short course"]
  d3["Another short course, when suitable: 4R or 3HR"]
  monitor{"Monthly visit: symptoms or high transaminases?"}
  stop(["Stop the medicine and evaluate"])
  done(["Finish the course"])
  start --> base
  base --> rif
  rif -->|"no"| long
  rif -->|"yes"| inh
  inh -->|"no"| r4
  inh -->|"yes"| hp
  hp -->|"no"| w3
  hp -->|"yes"| d3
  long --> monitor
  r4 --> monitor
  w3 --> monitor
  d3 --> monitor
  monitor -->|"yes"| stop
  monitor -->|"no"| done
```
