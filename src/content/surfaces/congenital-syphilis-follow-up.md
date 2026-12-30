---
title: "Congenital syphilis: blood tests after birth"
license: cdc-public-domain
diagram:
  summary: "When to repeat an infant’s tests and what persistent antibodies mean after the initial assessment."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Congenital syphilis" }]
  specialties: ["Neonatology", "Paediatrics", "Infectious diseases"]
  systems: ["Blood", "Lymphatic system"]
  stages: ["Follow-up"]
  patients: ["Newborns", "Infants"]
  boxes:
    start: [cdc-congenital-syphilis-2021/baseline]
    result: [cdc-congenital-syphilis-2021/negative, cdc-congenital-syphilis-2021/monitor]
    negative: [cdc-congenital-syphilis-2021/negative]
    follow: [cdc-congenital-syphilis-2021/monitor]
    treated: [cdc-congenital-syphilis-2021/treated, cdc-congenital-syphilis-2021/untreated]
    persistent: [cdc-congenital-syphilis-2021/treated]
    decline: [cdc-congenital-syphilis-2021/untreated]
    six: [cdc-congenital-syphilis-2021/six]
    treat: [cdc-congenital-syphilis-2021/six]
    stop: [cdc-congenital-syphilis-2021/six]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Congenital syphilis: blood tests after birth" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", select: ["ZA:Liver"], view: front }
      - { id: spleen, label: "Spleen", select: ["ZA:Spleen"], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body, note: 'Check for an enlarged liver at birth' }
  - { from: 'box:start', to: spleen, type: shown-on-body, note: 'Check for an enlarged spleen at birth' }
---

```mermaid
flowchart TD
  start["Maternal nontreponemal test<br/>reactive at delivery<br/>Newborn already assessed"]
  result{"Infant’s RPR or VDRL<br/>at birth?"}
  negative(["Retest at three months"])
  follow["Examine and repeat RPR or VDRL<br/>every 2–3 months until nonreactive"]
  treated{"Treated at birth?"}
  persistent(["Persistent titres at 6–12 months<br/>Expert review and<br/>cerebrospinal fluid examination"])
  decline["Observed because infection<br/>was less likely or unlikely<br/>Expect titres to fall by three months"]
  six{"Result at six months?"}
  treat(["Likely infection<br/>Treat the infant"])
  stop(["No further syphilis<br/>evaluation or treatment"])
  start --> result
  result -->|negative| negative
  result -->|reactive| follow
  follow --> treated
  treated -->|yes| persistent
  treated -->|no| decline
  decline --> six
  six -->|reactive| treat
  six -->|nonreactive| stop
```

Use this chart **after** the full assessment and treatment decision at birth. The anatomy view shows organ locations on an adult reference model.

RPR and VDRL are nontreponemal tests. Treponemal tests cannot measure treatment response because the mother’s antibodies can remain detectable for over 15 months.
