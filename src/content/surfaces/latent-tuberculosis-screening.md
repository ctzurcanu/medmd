---
title: "Latent tuberculosis: screening"
license: uspstf
diagram:
  summary: "Which adults are tested for tuberculosis infection, and how active disease is ruled out."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Latent tuberculosis }]
  specialties: [General practice, Infectious diseases, Pulmonology]
  systems: [Respiratory system, Immune system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    risk: [uspstf-ltbi-2023/screen, uspstf-ltbi-2023/risk]
    no: [uspstf-ltbi-2023/screen]
    bcg: [uspstf-ltbi-2023/test]
    igra: [uspstf-ltbi-2023/test]
    either: [uspstf-ltbi-2023/test]
    pos: [uspstf-ltbi-2023/test]
    again: [uspstf-ltbi-2023/interval]
    xray: [uspstf-ltbi-2023/positive]
    active: [uspstf-ltbi-2023/positive]
    refer: [uspstf-ltbi-2023/positive]
    treat: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Latent tuberculosis: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:xray', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult without symptoms of tuberculosis"]
  risk{"Born or lived in a high-prevalence country, or in a high-risk group setting?"}
  no(["No routine screening"])
  bcg{"BCG vaccination, or unlikely to return?"}
  igra["Blood test (IGRA) preferred"]
  either["Skin test or IGRA"]
  pos{"Positive?"}
  again(["Repeat by risk: from once to every year"])
  xray["History, examination, chest radiograph"]
  active{"Active tuberculosis?"}
  refer(["Evaluate and treat as active disease"])
  treat(["Treating latent tuberculosis"])
  start --> risk
  risk -->|"no"| no
  risk -->|"yes"| bcg
  bcg -->|"yes"| igra
  bcg -->|"no"| either
  igra --> pos
  either --> pos
  pos -->|"no"| again
  pos -->|"yes"| xray
  xray --> active
  active -->|"yes"| refer
  active -->|"no"| treat
  click treat "/diagrams/latent-tuberculosis-treatment"
```
