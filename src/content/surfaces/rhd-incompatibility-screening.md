---
title: "Rh(D) incompatibility: screening"
license: uspstf
diagram:
  summary: "Blood typing in pregnancy, and when immunoglobulin is given."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Rh isoimmunization }]
  specialties: [Obstetrics, Haematology]
  systems: [Blood, Reproductive system]
  stages: [Screening, Prevention]
  patients: [Pregnant women, Newborns]
  boxes:
    start: [uspstf-rhd-2004/first]
    neg: [uspstf-rhd-2004/first]
    usual: [uspstf-rhd-2004/first]
    father: [uspstf-rhd-2004/repeat]
    none: [uspstf-rhd-2004/repeat]
    test: [uspstf-rhd-2004/repeat]
    still: [uspstf-rhd-2004/repeat]
    spec: [uspstf-rhd-2004/repeat]
    dose: [uspstf-rhd-2004/dose, uspstf-rhd-2004/events]
    infant: [uspstf-rhd-2004/birth]
    second: [uspstf-rhd-2004/birth]
    done: [uspstf-rhd-2004/birth]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rh(D) incompatibility: screening" }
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
  start["First prenatal visit: Rh(D) type and antibodies"]
  neg{"Rh(D)-negative, without antibodies?"}
  usual(["Usual care; with antibodies, specialist care"])
  father{"Father known to be Rh(D)-negative?"}
  none(["No repeat test needed"])
  test["Antibody test again at 24 to 28 weeks"]
  still{"Still no antibodies?"}
  spec(["Sensitised: specialist care"])
  dose["Rh(D) immunoglobulin 300 µg"]
  infant{"Infant Rh(D)-positive or weakly positive?"}
  second(["Second dose, preferably within 72 hours of birth"])
  done(["No second dose"])
  start --> neg
  neg -->|"no"| usual
  neg -->|"yes"| father
  father -->|"yes"| none
  father -->|"no"| test
  test --> still
  still -->|"no"| spec
  still -->|"yes"| dose
  dose --> infant
  infant -->|"yes"| second
  infant -->|"no"| done
```

**After amniocentesis or abortion** an Rh(D)-negative woman without antibodies also gets a dose, unless the father is known to be Rh(D)-negative: 300 µg, or 50 µg before 13 weeks.
