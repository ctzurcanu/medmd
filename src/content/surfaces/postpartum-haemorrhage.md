---
title: "Postpartum haemorrhage: diagnosis and first response"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "The blood loss that starts treatment, the bundle of the first 15 minutes, and what comes next."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Postpartum hemorrhage }]
  specialties: [Obstetrics, Emergency medicine, Midwifery]
  systems: [Reproductive system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Postpartum women]
  boxes:
    start: [who-pph-2025/21, who-pph-2025/23]
    dx: [who-pph-2025/22]
    watch: [who-pph-2025/21, who-pph-2025/23]
    bundle: [who-pph-2025/29]
    massage: [who-pph-2025/26]
    oxy: [who-pph-2025/24]
    txa: [who-pph-2025/27]
    fluid: [who-pph-2025/28]
    exam: [who-pph-2025/29]
    stop: [who-pph-2025/25, who-pph-2025/29]
    done: [who-pph-2025/21]
    second: [who-pph-2025/25, who-pph-2025/27]
    up: [who-pph-2025/29]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Postpartum haemorrhage: diagnosis and first response" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:massage', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["After birth: measure blood loss, feel the uterus"]
  dx{"500 mL, or 300 mL with an abnormal pulse or pressure?"}
  watch(["Keep measuring, above all in the first 2 hours"])
  bundle["Start everything within 15 minutes"]
  massage["Massage the uterus"]
  oxy["Oxytocin 10 IU by vein, then 10 to 20 IU over 4 hours"]
  txa["Tranexamic acid 1 g by vein, within 3 hours of birth"]
  fluid["Crystalloid fluids by vein"]
  exam["Examine the genital tract"]
  stop{"Bleeding stops?"}
  done(["Keep watching"])
  second["Ergometrine or misoprostol 800 µg; second gram of tranexamic acid after 30 minutes"]
  up(["Escalate care"])
  start --> dx
  dx -->|"no"| watch
  dx -->|"yes"| bundle
  bundle --> massage
  bundle --> oxy
  bundle --> txa
  bundle --> fluid
  bundle --> exam
  massage --> stop
  oxy --> stop
  txa --> stop
  fluid --> stop
  exam --> stop
  stop -->|"yes"| done
  stop -->|"no"| second
  second --> up
```
