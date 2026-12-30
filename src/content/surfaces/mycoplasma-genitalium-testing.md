---
title: "Mycoplasma genitalium: who needs a test?"
license: cdc-public-domain
diagram:
  summary: "Testing for recurrent inflammation and the role of resistance results."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Mycoplasma genitalium infection" }, { name: "Urethritis" }, { name: "Uterine cervicitis" }, { name: "Pelvic inflammatory disease" }]
  specialties: [Sexual health, "Infectious diseases", "Gynaecology", "Urology"]
  systems: ["Reproductive system", "Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    reason: [cdc-mgen-2021/screen, cdc-mgen-2021/recurrent, cdc-mgen-2021/pid]
    screening: [cdc-mgen-2021/screen]
    avoid: [cdc-mgen-2021/screen]
    relapse: [cdc-mgen-2021/recurrent]
    pelvic: [cdc-mgen-2021/pid]
    consider: [cdc-mgen-2021/pid]
    access: [cdc-mgen-2021/test, cdc-mgen-2021/unavailable]
    order: [cdc-mgen-2021/test]
    resist: [cdc-mgen-2021/resistance]
    suspect: [cdc-mgen-2021/unavailable]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Mycoplasma genitalium: who needs a test?" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix of the uterus", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:relapse', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  reason{"Reason for testing?"}
  screening["Routine screening<br/>without symptoms"]
  avoid(["Screening is not advised"])
  relapse["Recurrent nongonococcal urethritis<br/>in men or recurrent<br/>cervicitis in women"]
  pelvic["Pelvic inflammatory<br/>disease in women"]
  consider["Consider testing"]
  access{"NAAT available?"}
  order["Order an M. genitalium NAAT"]
  resist(["Add resistance testing if available<br/>to guide treatment"])
  suspect(["Keep M. genitalium among<br/>the possible causes"])
  reason --> screening
  screening --> avoid
  reason --> relapse
  reason --> pelvic
  pelvic --> consider
  consider -->|if testing| access
  relapse --> access
  access -->|yes| order
  access -->|no| suspect
  order --> resist
```

NAAT means nucleic acid amplification test. This diagram covers urogenital testing. Partner evaluation and persistent proctitis are separate questions.
