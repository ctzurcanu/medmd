---
title: "Monitoring syphilis treatment in pregnancy"
license: cdc-public-domain
diagram:
  summary: "When to repeat titres and which findings at delivery suggest inadequate maternal treatment."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Syphilis in pregnancy" }]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    treated: [cdc-syphilis-pregnancy-2021/timing]
    early: [cdc-syphilis-pregnancy-2021/concern]
    sooner: [cdc-syphilis-pregnancy-2021/concern]
    when: [cdc-syphilis-pregnancy-2021/timing]
    interval: [cdc-syphilis-pregnancy-2021/timing]
    birth: [cdc-syphilis-pregnancy-2021/timing, cdc-syphilis-pregnancy-2021/delivery]
    concerns: [cdc-syphilis-pregnancy-2021/delivery]
    likely: [cdc-syphilis-pregnancy-2021/delivery]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Monitoring syphilis treatment in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:treated', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  treated["Syphilis treated in pregnancy"]
  early{"Reinfection or treatment failure suspected?"}
  sooner["Check titres sooner"]
  when{"Treated by 24 weeks?"}
  interval["Routine check at least eight weeks after treatment"]
  birth["Repeat at delivery and assess clinical signs"]
  concerns["Check treatment date and compare with pretreatment titre"]
  likely["Inadequate maternal treatment likely"]
  treated --> early
  early -->|Yes| sooner
  early -->|No| when
  when -->|Yes| interval
  when -->|Later| birth
  interval --> birth
  sooner --> birth
  birth --> concerns
  concerns -->|Delivery within 30 days, signs or fourfold rise| likely
```

Use quantitative nontreponemal titres. Many patients have less than a fourfold fall by delivery even after successful treatment. A fourfold rise sustained for more than two weeks raises concern for reinfection or treatment failure.
