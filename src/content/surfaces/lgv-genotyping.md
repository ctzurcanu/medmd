---
title: "When to request LGV genotyping"
license: ogl-canada
diagram:
  summary: "Use Canadian criteria for additional testing after a positive chlamydia test."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Lymphogranuloma venereum" }, { name: "Chlamydia" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system", "Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    test: [phac-chlamydia-screening-2025/lgv-test]
    signs: [phac-chlamydia-screening-2025/lgv-refer]
    partner: [phac-chlamydia-screening-2025/lgv-refer]
    request: [phac-chlamydia-screening-2025/lgv-refer]
    rectal: [phac-chlamydia-screening-2025/lgv-rectal]
    risk: [phac-chlamydia-screening-2025/lgv-rectal]
    consider: [phac-chlamydia-screening-2025/lgv-rectal]
    routine: [phac-chlamydia-screening-2025/lgv-rectal]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to request LGV genotyping" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: rectum, label: "Rectum", select: ["FMA14544"], view: front }
links:
  - { from: 'box:rectal', to: rectum, type: shown-on-body }
---

```mermaid
flowchart TD
  test["Positive chlamydia test"]
  signs{"Symptoms compatible with LGV?"}
  partner{"Sexual partner diagnosed with LGV?"}
  request["Refer for LGV genotyping"]
  rectal{"Rectal infection in a man who has sex with men?"}
  risk{"LGV risk factors?"}
  consider["Consider LGV genotyping"]
  routine["No routine genotyping"]
  test --> signs
  signs -->|Yes| request
  signs -->|No| partner
  partner -->|Yes| request
  partner -->|No| rectal
  rectal -->|No| routine
  rectal -->|Yes| risk
  risk -->|Yes| consider
  risk -->|No| routine
```

Lymphogranuloma venereum (LGV) can present with proctitis or marked swelling of groin lymph nodes. This guide addresses confirmation only. Antibody tests can cross-react and do not reliably establish the diagnosis.
