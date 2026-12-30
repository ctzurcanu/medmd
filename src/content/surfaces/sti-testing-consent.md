---
title: "Consent and counselling for STI testing"
license: ogl-canada
diagram:
  summary: "Support a voluntary choice about testing and adapt the conversation to the result."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexually transmitted infections" }, { name: "Blood-borne infections" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Screening", "Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-stbbi-counselling-2026/informed]
    understand: [phac-stbbi-counselling-2026/informed]
    clarify: [phac-stbbi-counselling-2026/informed]
    decide: [phac-stbbi-counselling-2026/consent]
    stop: [phac-stbbi-counselling-2026/consent]
    test: [phac-stbbi-counselling-2026/consent]
    negative: [phac-stbbi-counselling-2026/negative]
    positive: [phac-stbbi-counselling-2026/positive]
    partners: [phac-stbbi-counselling-2026/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Consent and counselling for STI testing" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Discuss testing, questions and available support"]
  understand{"Understands transmission, trade-offs and possible results?"}
  clarify["Explain unclear points and revisit the choice"]
  decide{"Informed consent given?"}
  stop["Respect the decision and defer testing"]
  test["Test and discuss results"]
  negative["Explain the window period and prevention options"]
  positive["Discuss care, confirmation and support"]
  partners["Explain confidentiality limits and partner services"]
  start --> understand
  understand -->|No| clarify
  understand -->|Yes| decide
  decide -->|No| stop
  decide -->|Yes| test
  test -->|Negative| negative
  test -->|Positive| positive
  positive --> partners
```

Canadian guidance also applies to blood-borne infections, including HIV. Ask how much information the person needs. Discuss possible limits to confidentiality and reporting requirements in the local setting.
