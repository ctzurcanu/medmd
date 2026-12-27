---
title: "Pelvic inflammatory disease: diagnosis and treatment"
license: cdc-public-domain
diagram:
  summary: "When to treat on suspicion, who is admitted, and the regimens."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Pelvic inflammatory disease }]
  specialties: [Gynaecology, Emergency medicine, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Women]
  boxes:
    start: [cdc-pid-2021/diagnosis]
    tender: [cdc-pid-2021/diagnosis]
    other: [cdc-pid-2021/diagnosis]
    admit: [cdc-pid-2021/hospital]
    iv: [cdc-pid-2021/parenteral]
    im: [cdc-pid-2021/oral]
    better: [cdc-pid-2021/reassess]
    change: [cdc-pid-2021/reassess]
    partners: [cdc-pid-2021/partners]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pelvic inflammatory disease: diagnosis and treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterine-tubes, label: "Uterine tubes", latin: "tubae uterinae", select: ["TA98FEMALE:A09.1.02.001"], view: front }
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterine-tubes, type: shown-on-body }
  - { from: 'box:tender', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sexually active woman with pelvic or lower abdominal pain"]
  tender{"No other cause, and tender cervix, uterus or adnexa?"}
  other(["Look for another cause"])
  admit{"Emergency, abscess, pregnancy, severe illness, vomiting or over 38.5 °C?"}
  iv["Hospital: ceftriaxone IV with doxycycline and metronidazole"]
  im["Ceftriaxone 500 mg once, with doxycycline and metronidazole for 14 days"]
  better{"Better within 72 hours?"}
  change["Reassess, treat by vein, consider admission"]
  partners(["Finish the course; treat partners of the past 60 days"])
  start --> tender
  tender -->|"no"| other
  tender -->|"yes"| admit
  admit -->|"yes"| iv
  admit -->|"no"| im
  im --> better
  better -->|"no"| change
  change --> iv
  better -->|"yes"| partners
  iv --> partners
```
