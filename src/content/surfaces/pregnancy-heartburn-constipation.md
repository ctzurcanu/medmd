---
title: "Heartburn and constipation in pregnancy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Diet and lifestyle changes for common pregnancy symptoms and options if symptoms persist."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Heartburn" }, { name: "Constipation" }]
  specialties: ["Obstetrics", "General practice"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    symptom: [who-maternal-2025/heartburn-advice, who-maternal-2025/constipation-diet]
    reflux: [who-maternal-2025/heartburn-advice]
    bowel: [who-maternal-2025/constipation-diet]
    persists: [who-maternal-2025/heartburn-antacid]
    ongoing: [who-maternal-2025/constipation-fibre]
    antacid: [who-maternal-2025/heartburn-antacid]
    fibre: [who-maternal-2025/constipation-fibre]
    better: [who-maternal-2025/heartburn-advice, who-maternal-2025/constipation-diet]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Heartburn and constipation in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: oesophagus, label: "Oesophagus", select: ["TA98FEMALE:A05.4.01.001"], view: front }
      - { id: colon, label: "Colon", select: ["TA98FEMALE:A05.7.03.001"], view: front }
links:
  - { from: 'box:reflux', to: oesophagus, type: shown-on-body }
  - { from: 'box:bowel', to: colon, type: shown-on-body }
---

```mermaid
flowchart TD
  symptom{"Which symptom during pregnancy?"}
  reflux["Avoid large, fatty<br/>meals and raise<br/>the head of the bed"]
  bowel["Check water intake and add fibre-rich foods"]
  persists{"Heartburn still troublesome?"}
  ongoing{"Constipation persists?"}
  antacid["Offer an antacid<br/>Check timing with<br/>supplements"]
  fibre["Discuss wheat bran or another fibre supplement"]
  better["Continue helpful diet or lifestyle changes"]
  symptom -->|Heartburn| reflux
  symptom -->|Constipation| bowel
  reflux --> persists
  bowel --> ongoing
  persists -->|Yes| antacid
  persists -->|No| better
  ongoing -->|No| better
  ongoing -->|Yes| fibre
```

This pathway covers uncomplicated symptoms in pregnancy. Leave at least two hours between an antacid and an iron or folic acid supplement because antacids can reduce absorption.
