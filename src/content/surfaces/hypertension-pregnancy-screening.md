---
title: "High blood pressure in pregnancy: screening"
license: uspstf
diagram:
  summary: "How blood pressure is followed in pregnancy, and what a raised reading leads to."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Hypertension, pregnancy-induced" }, { name: Pre-eclampsia }]
  specialties: [Obstetrics, General practice]
  systems: [Cardiovascular system, Reproductive system]
  stages: [Screening, Diagnosis]
  patients: [Pregnant women]
  boxes:
    start: [uspstf-htn-pregnancy-2023/screen]
    measure: [uspstf-htn-pregnancy-2023/screen, uspstf-htn-pregnancy-2023/how]
    raised: [uspstf-htn-pregnancy-2023/positive]
    next: [uspstf-htn-pregnancy-2023/how]
    repeat: [uspstf-htn-pregnancy-2023/positive]
    conf: [uspstf-htn-pregnancy-2023/positive]
    eval: [uspstf-htn-pregnancy-2023/positive]
    manage: [uspstf-htn-pregnancy-2023/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "High blood pressure in pregnancy: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnant, without known hypertension"]
  measure["Measure blood pressure at every prenatal visit"]
  raised{"140 or more systolic, or 90 or more diastolic?"}
  next(["Measure at the next visit"])
  repeat["Measure again at least 4 hours later"]
  conf{"Still raised?"}
  eval["Diagnostic evaluation"]
  manage(["Close monitoring and evidence-based management"])
  start --> measure
  measure --> raised
  raised -->|"no"| next
  raised -->|"yes"| repeat
  repeat --> conf
  conf -->|"no"| next
  conf -->|"yes"| eval
  eval --> manage
```
