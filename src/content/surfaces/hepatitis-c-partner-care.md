---
title: "Sexual partner care in hepatitis C"
license: cdc-public-domain
diagram:
  summary: "How to discuss transmission, testing and prevention with partners of people with hepatitis C."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Hepatitis C" }]
  specialties: ["Infectious diseases", "General practice"]
  systems: ["Digestive system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [cdc-hcv-2021/coinfection]
    status: [cdc-hcv-2021/coinfection]
    hiv: [cdc-hcv-2021/coinfection]
    test: [cdc-hcv-2021/coinfection]
    partners: [cdc-hcv-2021/steady, cdc-hcv-2021/several]
    discuss: [cdc-hcv-2021/steady]
    prevention: [cdc-hcv-2021/several]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sexual partner care in hepatitis C" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Hepatitis C diagnosis"]
  status["Check HIV and hepatitis B status if unknown"]
  hiv{"HIV also present?"}
  test["Test partners for both HIV and hepatitis C"]
  partners{"Partner situation?"}
  discuss["Discuss transmission and testing with the partner"]
  prevention["Recommend condoms and discuss HIV prevention"]
  start --> status
  status --> hiv
  hiv -->|Yes| test
  hiv -->|No| partners
  test --> partners
  partners -->|One steady long-term partner| discuss
  partners -->|Multiple partners| prevention
```

This addresses sexual transmission of hepatitis C. Discuss additional HIV prevention when indicated. HIV pre-exposure prophylaxis protects against HIV and does not prevent hepatitis C.
