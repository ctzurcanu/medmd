---
title: "Appendicitis surgery during pregnancy"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Plan imaging and the operative approach by trimester with the surgical and obstetric teams."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Acute appendicitis in pregnancy"}]
  specialties: ["Surgery", "Obstetrics"]
  systems: ["Digestive system", "Reproductive system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["ietsi-3615/appendicitis-in-pregnancy-1"]
    n1: ["ietsi-3615/appendicitis-in-pregnancy-2"]
    n2: ["ietsi-3615/appendicitis-in-pregnancy-3"]
    n3: ["ietsi-3615/appendicitis-in-pregnancy-4"]
    n4: ["ietsi-3615/appendicitis-in-pregnancy-5"]
    n5: ["ietsi-3615/appendicitis-in-pregnancy-6"]
    n6: ["ietsi-3615/appendicitis-in-pregnancy-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Appendicitis surgery during pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected appendicitis in<br/>pregnancy with inconclusive<br/>abdominal ultrasound"]
    n1["Obtain abdominal MRI and<br/>reassess clinically"]
    n2{"Appendicitis confirmed and<br/>surgery indicated?"}
    n3{"Which trimester?"}
    n4["Consider laparoscopic<br/>appendicectomy where expertise<br/>and equipment allow"]
    n5["Consider an open operation with<br/>the surgical team"]
    n6["Reassess uncertain findings and<br/>alternative causes of pain"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 -->|"First or second"| n4
    n3 -->|"Third"| n5
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/3615) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
