---
title: "Abdominal aortic aneurysm: screening"
license: uspstf
diagram:
  summary: "Who is offered one ultrasound of the aorta, and what its width leads to."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Abdominal aortic aneurysm }]
  specialties: [General practice, Vascular surgery]
  systems: [Cardiovascular system]
  stages: [Screening, Follow-up]
  patients: [Adults, Older adults]
  boxes:
    start: none
    sex: [uspstf-aaa-2019/smoked, uspstf-aaa-2019/women-low]
    msmoke: [uspstf-aaa-2019/smoked, uspstf-aaa-2019/never]
    wrisk: [uspstf-aaa-2019/women-low, uspstf-aaa-2019/women-risk]
    select: [uspstf-aaa-2019/never]
    unsure: [uspstf-aaa-2019/women-risk]
    no: [uspstf-aaa-2019/women-low]
    scan: [uspstf-aaa-2019/smoked]
    width: [uspstf-aaa-2019/size]
    done: [uspstf-aaa-2019/smoked]
    big: [uspstf-aaa-2019/size]
    repair: [uspstf-aaa-2019/size]
    watch: [uspstf-aaa-2019/size]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Abdominal aortic aneurysm: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: abdominal-aorta, label: "Abdominal aorta", latin: "aorta abdominalis", select: ["BDM:male:human_20_male_cardiovascular_system-abdominal_aorta_ID"], view: front }
links:
  - { from: 'box:scan', to: abdominal-aorta, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult of 65 to 75 without symptoms"]
  sex{"Man or woman?"}
  msmoke{"Ever smoked (100 cigarettes or more)?"}
  wrisk{"Ever smoked, or family history?"}
  select["Offer screening selectively, by history and preference"]
  unsure(["Evidence insufficient: clinical judgement"])
  no(["Do not screen"])
  scan["One abdominal ultrasound"]
  width{"Aorta 3.0 cm or wider?"}
  done(["No further screening"])
  big{"5.5 cm or more, or over 4.0 cm and grown 1.0 cm in a year?"}
  repair(["Refer: repair is standard"])
  watch(["Watch with repeated ultrasound"])
  start --> sex
  sex -->|"man"| msmoke
  sex -->|"woman"| wrisk
  msmoke -->|"yes"| scan
  msmoke -->|"no"| select
  select -->|"chosen"| scan
  wrisk -->|"no"| no
  wrisk -->|"yes"| unsure
  scan --> width
  width -->|"no"| done
  width -->|"yes"| big
  big -->|"yes"| repair
  big -->|"no"| watch
```
