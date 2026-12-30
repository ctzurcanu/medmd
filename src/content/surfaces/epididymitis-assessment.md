---
title: "Acute epididymitis or testicular torsion?"
license: cdc-public-domain
diagram:
  summary: "When scrotal pain needs emergency referral and which tests help identify an infection."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Epididymitis" }, { name: "Testicular torsion" }]
  specialties: [Sexual health, "Urology", "Emergency medicine", "Infectious diseases"]
  systems: ["Reproductive system", "Urinary system"]
  stages: ["Diagnosis", "Treatment", "Follow-up"]
  patients: ["Men", "Adolescents"]
  boxes:
    start: [cdc-epididymitis-2021/torsion]
    urgent: [cdc-epididymitis-2021/torsion]
    refer: [cdc-epididymitis-2021/torsion]
    check: [cdc-epididymitis-2021/inflammation]
    evidence: [cdc-epididymitis-2021/torsion]
    test: [cdc-epididymitis-2021/tests]
    visit: [cdc-epididymitis-2021/visit]
    review: [cdc-epididymitis-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute epididymitis or testicular torsion?" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: epi, label: "Epididymides", select: ["ZA:Epididymis.l","ZA:Epididymis.r"], view: front }
      - { id: testes, label: "Testes", select: ["ZA:Testis.l","ZA:Testis.r"], view: front }
links:
  - { from: 'box:start', to: epi, type: shown-on-body }
  - { from: 'box:refer', to: testes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute scrotal pain<br/>and suspected epididymitis"]
  urgent{"Sudden severe one-sided pain,<br/>possible torsion or<br/>uncertain diagnosis?"}
  refer(["Immediate urology referral<br/>to assess for torsion"])
  check["Check for inflammation in<br/>first-void urine or a urethral smear"]
  evidence{"Findings at this visit support<br/>urethritis or urinary infection?"}
  test["Order chlamydia and gonorrhoea NAAT<br/>plus bacterial urine culture"]
  visit["Test for HIV and syphilis<br/>If sexually active, treat at this visit"]
  review(["No improvement within 72 hours?<br/>Reassess diagnosis and treatment"])
  start --> urgent
  urgent -->|yes| refer
  urgent -->|no| check
  check --> test
  test --> evidence
  evidence -->|no| refer
  evidence -->|yes| visit
  visit --> review
```

Testicular torsion is a surgical emergency. Do not wait for test results if torsion is possible. Partial torsion can resemble epididymitis on ultrasound. A negative scan does not exclude epididymitis.

NAAT means nucleic acid amplification test. When treating sexually active men for suspected acute epididymitis, begin treatment at the visit while laboratory results are pending.
