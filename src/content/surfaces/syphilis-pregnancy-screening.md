---
title: "Syphilis in pregnancy: screening"
license: uspstf
diagram:
  summary: "Early testing of every pregnant woman, and treatment when positive."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Syphilis }, { name: "Syphilis, congenital" }]
  specialties: [Obstetrics, Infectious diseases]
  systems: [Reproductive system]
  stages: [Screening, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [uspstf-syphilis-pregnancy-2025/screen]
    test: [uspstf-syphilis-pregnancy-2025/test]
    pos: [uspstf-syphilis-pregnancy-2025/test]
    again: [uspstf-syphilis-pregnancy-2025/late]
    allergy: [uspstf-syphilis-pregnancy-2025/positive]
    desens: [uspstf-syphilis-pregnancy-2025/positive]
    pen: [uspstf-syphilis-pregnancy-2025/positive]
    half: [uspstf-syphilis-pregnancy-2025/positive]
    us: [uspstf-syphilis-pregnancy-2025/positive]
    follow: [uspstf-syphilis-pregnancy-2025/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Syphilis in pregnancy: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:us', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["First prenatal visit, or first opportunity up to delivery"]
  test["Blood tests: treponemal and nontreponemal"]
  pos{"Syphilis confirmed?"}
  again(["Repeat by local guidance: evidence limited"])
  allergy{"Allergic to penicillin?"}
  desens["Desensitise"]
  pen["Penicillin G by injection"]
  half{"Second half of pregnancy?"}
  us(["Ultrasound of the fetus"])
  follow(["Follow-up by CDC guidance"])
  start --> test
  test --> pos
  pos -->|"no"| again
  pos -->|"yes"| allergy
  allergy -->|"yes"| desens
  desens --> pen
  allergy -->|"no"| pen
  pen --> half
  half -->|"yes"| us
  half -->|"no"| follow
```
