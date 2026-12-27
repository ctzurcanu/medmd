---
title: 'Bleeding or thrombosed haemorrhoids'
license: cc-by-4.0
diagram:
  summary: 'What to check, and what to do about a painful clot.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Haemorrhoids' }]
  specialties: [Surgery, Emergency medicine, General practice]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [wses-anorectal-2021/h1]
    all: [wses-anorectal-2021/h2]
    thr: none
    cons: [wses-anorectal-2021/h2]
    pain: [wses-anorectal-2021/h5, wses-anorectal-2021/h4]
    choice: [wses-anorectal-2021/h3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bleeding or thrombosed haemorrhoids' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Rule out other causes of bleeding;<br/>rectal examination, anoscopy"] --> all["Fibre, water, toilet habits;<br/>flavonoids may help"]
  all --> thr{"Thrombosed?"}
  thr -->|no| cons["Continue"]
  thr -->|yes| pain["Muscle relaxant ointment.<br/>Do not cut and drain<br/>the clot"]
  pain --> choice["Wait, or early excision:<br/>by preference and expertise"]
```

Point at a box to see the recommendation behind it.

Blood in the stool is not put down to haemorrhoids without a check.
