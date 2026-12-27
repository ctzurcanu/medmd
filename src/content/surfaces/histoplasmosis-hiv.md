---
title: "Histoplasmosis with HIV: treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Antigen test, treatment by severity, and a year of itraconazole."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Histoplasmosis }, { name: HIV infections }]
  specialties: [Infectious diseases]
  systems: [Immune system, Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [who-ahd-2025/histo-dx]
    pos: [who-ahd-2025/histo-dx]
    other: [who-ahd-2025/histo-dx]
    sev: [who-ahd-2025/histo-severe, who-ahd-2025/histo-mild]
    amb: [who-ahd-2025/histo-severe]
    itra: [who-ahd-2025/histo-mild]
    keep: [who-ahd-2025/histo-keep]
    cns: [who-ahd-2025/histo-art]
    art: [who-ahd-2025/histo-art]
    spec: [who-ahd-2025/histo-art]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Histoplasmosis with HIV: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected disseminated histoplasmosis: antigen test"]
  pos{"Found?"}
  other(["Look for another cause"])
  sev{"Severe or moderately severe?"}
  amb["Liposomal amphotericin B 3 mg/kg for 2 weeks"]
  itra["Itraconazole 200 mg 3 times a day for 3 days, then twice a day"]
  keep(["Itraconazole 200 mg twice a day for 12 months"])
  cns{"Nervous system involved?"}
  art(["Antiretrovirals as soon as possible"])
  spec(["Timing with a specialist"])
  start --> pos
  pos -->|"no"| other
  pos -->|"yes"| sev
  sev -->|"yes"| amb
  sev -->|"no"| itra
  amb --> keep
  itra --> keep
  pos -->|"yes"| cns
  cns -->|"no"| art
  cns -->|"yes"| spec
```
