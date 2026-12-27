---
title: 'Chronic constipation in adults'
license: cc-by-nc-4.0
diagram:
  summary: 'Diet and laxatives first, tests when they do not help.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Constipation' }]
  specialties: [Gastroenterology, General practice]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [ksnm-constipation-2022/dre]
    al: [ksnm-constipation-2022/colon]
    col: [ksnm-constipation-2022/colon]
    diet: [ksnm-constipation-2022/fibre, ksnm-constipation-2022/bulk]
    osm: [ksnm-constipation-2022/osm, ksnm-constipation-2022/mg]
    a1: none
    keep: [ksnm-constipation-2022/osm]
    stim: [ksnm-constipation-2022/stim, ksnm-constipation-2022/new]
    a2: [ksnm-constipation-2022/phys]
    phys: [ksnm-constipation-2022/phys]
    def: [ksnm-constipation-2022/bio, ksnm-constipation-2022/col]
    bio: [ksnm-constipation-2022/bio]
    slow: [ksnm-constipation-2022/col]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic constipation in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
      - { id: sigmoid, label: Sigmoid colon, latin: 'colon sigmoideum', select: ['ZA:Sigmoid colon'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:osm', to: large-intestine, type: shown-on-body }
  - { from: 'box:phys', to: sigmoid, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chronic constipation:<br/>history and rectal<br/>examination"] --> al{"Alarm symptoms, or no<br/>bowel cancer screening?"}
  al -->|yes| col["Colonoscopy"]
  al -->|no| diet["Fibre, exercise,<br/>bulking agent"]
  col --> diet
  diet --> osm["Osmotic laxative such as<br/>polyethylene glycol"]
  osm --> a1{"Enough?"}
  a1 -->|yes| keep["Can continue<br/>long term"]
  a1 -->|no| stim["Stimulant for a short time, or<br/>prucalopride, lubiprostone<br/>or linaclotide"]
  stim --> a2{"No response after<br/>12 weeks?"}
  a2 -->|yes| phys["Tests of the rectum<br/>and transit time"]
  phys --> def{"Defecatory<br/>disorder?"}
  def -->|yes| bio["Biofeedback"]
  def -->|no| slow["Slow transit: surgery only in<br/>highly selected patients"]
```

Point at a box to see the recommendation behind it.

The order of the laxatives is a simplification; the consensus says which ones work but gives no fixed order. Use magnesium with care in kidney disease.
