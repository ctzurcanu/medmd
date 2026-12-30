---
title: "Colour flow settings for fetal cardiac screening"
license: cc-by-4.0
diagram:
  summary: "Adjust velocity scale for the structure being examined during second-trimester screening."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-heart-colour-1"]
    n1: ["isuog-heart-2023/fetal-heart-colour-2"]
    n2: ["isuog-heart-2023/fetal-heart-colour-3"]
    n3: ["isuog-heart-2023/fetal-heart-colour-4"]
    n4: ["isuog-heart-2023/fetal-heart-colour-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Colour flow settings for fetal cardiac screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["When adding colour, display<br/>grayscale alongside the colour<br/>image"]
    n1{"Which flow is being assessed?"}
    n2["Start around 50 to 70 cm per<br/>second"]
    n3["Use a lower scale around 15 to<br/>25 cm per second"]
    n4["Use low persistence and check<br/>for smooth real-time valve and<br/>vessel motion"]
    n0 --> n1
    n1 -->|"Intracardiac or arterial"| n2
    n1 -->|"Venous"| n3
    n2 --> n4
    n3 --> n4
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
