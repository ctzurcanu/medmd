---
title: 'Advanced HIV: three quick tests'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Finding the infections that kill before symptoms start.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Advanced HIV disease' }]
  specialties: [Infectious diseases]
  systems: [Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [br-aids/b]
    dan: [br-aids/a]
    hosp: [br-aids/a]
    tests: [br-aids/b]
    res: [br-aids/c, br-aids/d, br-aids/e]
    cry: [br-aids/c]
    tb: [br-aids/d]
    his: [br-aids/e]
    art: [br-aids/b, br-aids/d]
    late: [br-aids/c, br-aids/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Advanced HIV: three quick tests' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["CD4 under 200, or<br/>stage 3 or 4"] --> dan{"Danger signs?"}
  dan -->|yes| hosp["Stabilise,<br/>hospital"]
  dan -->|no| tests["Co-trimoxazole; quick tests for<br/>cryptococcus, tuberculosis, histoplasma"]
  hosp --> tests
  tests --> res{"Positive?"}
  res -->|cryptococcus| cry["Lumbar puncture with signs in the<br/>nervous system; antifungal"]
  res -->|tuberculosis| tb["Tuberculosis<br/>treatment"]
  res -->|histoplasma| his["Itraconazole or<br/>amphotericin"]
  res -->|none| art["HIV treatment within<br/>7 days"]
  tb --> art
  his --> art
  cry --> late["Meningitis: HIV treatment<br/>after 4–6 weeks"]
```

Point at a box to see the recommendation behind it.

Danger signs: 30 breaths a minute or more, pulse 120 or more, fever, low blood pressure, oxygen under 90%, cannot walk alone, confused. Tuberculous meningitis also means waiting 4–6 weeks. The timing with tuberculosis differs between countries: compare [starting HIV treatment](../hiv-starting-treatment/).
