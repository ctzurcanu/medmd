---
title: "Urethritis in men: diagnosis and treatment"
license: cdc-public-domain
diagram:
  summary: "Objective signs first, then treatment, and the steps when it persists."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Urethritis }]
  specialties: [General practice, Urology, Infectious diseases]
  systems: [Urinary system, Reproductive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Men]
  boxes:
    start: none
    signs: [cdc-urethritis-2021/diagnosis]
    test0: [cdc-urethritis-2021/diagnosis]
    gc: [cdc-urethritis-2021/diagnosis, cdc-urethritis-2021/empiric]
    treatgc: none
    both: [cdc-urethritis-2021/empiric]
    doxy: [cdc-urethritis-2021/ngu]
    persist: [cdc-urethritis-2021/persistent]
    follow: [cdc-urethritis-2021/follow]
    trich: [cdc-urethritis-2021/persistent]
    mg: [cdc-urethritis-2021/persistent]
    refer: [cdc-urethritis-2021/refer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urethritis in men: diagnosis and treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: urethra, label: "Urethra", latin: "urethra masculina", select: ["ZA:Urethra"] }
links:
  - { from: 'box:signs', to: urethra, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Discharge, burning or itching of the urethra"]
  signs{"Objective signs of inflammation?"}
  test0(["Test for chlamydia and gonorrhoea, treat by result"])
  gc{"Gonorrhoea?"}
  treatgc(["Treating gonorrhoea"])
  both["Not known: treat for gonorrhoea and chlamydia"]
  doxy["Excluded: doxycycline 100 mg twice a day for 7 days"]
  persist{"Symptoms and inflammation persist?"}
  follow(["Treat partners; test again after 3 months when an infection was found"])
  trich["Trichomonas likely: metronidazole or tinidazole 2 g once"]
  mg["Otherwise Mycoplasma genitalium: doxycycline, then moxifloxacin"]
  refer(["Still there: refer"])
  start --> signs
  signs -->|"no"| test0
  signs -->|"yes"| gc
  gc -->|"yes"| treatgc
  gc -->|"not known"| both
  gc -->|"no"| doxy
  both --> persist
  doxy --> persist
  persist -->|"no"| follow
  persist -->|"yes"| trich
  persist -->|"yes"| mg
  trich --> refer
  mg --> refer
  click treatgc "/diagrams/gonorrhoea-treatment"
```
