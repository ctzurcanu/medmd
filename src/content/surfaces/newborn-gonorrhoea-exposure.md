---
title: "Newborn exposed to untreated gonorrhoea"
license: cdc-public-domain
diagram:
  summary: "How maternal infection changes the newborn assessment, even when there are no signs at birth."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Gonorrhea" }, { name: "Ophthalmia neonatorum" }]
  specialties: ["Neonatology", "Paediatrics", "Infectious diseases"]
  systems: ["Sense organs", "Reproductive system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Newborns"]
  boxes:
    birth: [cdc-gonorrhoea-neonates-2021/exposed]
    test: [cdc-gonorrhoea-neonates-2021/exposed]
    family: [cdc-gonorrhoea-neonates-2021/family]
    signs: [cdc-gonorrhoea-neonates-2021/eye, cdc-gonorrhoea-neonates-2021/spread, cdc-gonorrhoea-neonates-2021/well]
    well: [cdc-gonorrhoea-neonates-2021/well]
    eye: [cdc-gonorrhoea-neonates-2021/eye]
    assess: [cdc-gonorrhoea-neonates-2021/eye]
    spread: [cdc-gonorrhoea-neonates-2021/spread]
    specialist: [cdc-gonorrhoea-neonates-2021/eye, cdc-gonorrhoea-neonates-2021/spread]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Newborn exposed to untreated gonorrhoea" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: "Eyes", select: ["LOCAL:bilateral-eyes"], view: front }
links:
  - { from: 'box:eye', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  birth["Maternal gonorrhoea<br/>untreated at delivery"]
  test["Test newborn at exposed sites<br/>Start presumptive treatment"]
  family(["Evaluate, test and treat<br/>the mother and her partners"])
  signs{"Which findings are present?"}
  well(["No signs<br/>Use the regimen for exposed<br/>newborns without signs"])
  eye["Gonococcal eye infection<br/>Give systemic treatment<br/>and test for chlamydia"]
  assess["Check for sepsis, arthritis<br/>and meningitis"]
  spread["Signs of spread<br/>Assess for disseminated infection"]
  specialist(["Involve an infectious<br/>disease specialist"])
  birth --> test
  birth --> family
  test --> signs
  signs --> well
  signs --> eye
  signs --> spread
  eye --> assess
  assess --> specialist
  spread --> specialist
```

This pathway starts with **untreated maternal gonorrhoea**. Routine newborn eye prophylaxis is a separate decision. The anatomy view shows the location of the eyes on an adult reference model.
