---
title: 'Viral encephalitis and meningitis'
license: cc-by-4.0
diagram:
  summary: 'Aciclovir at once, then find the cause.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Encephalitis' }, { name: 'Viral meningitis' }]
  specialties: [Neurology, Emergency medicine, Infectious diseases]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    enc: none
    now: [dgn-encephalitis-2026/acv, dgn-encephalitis-2026/abx]
    men: [dgn-encephalitis-2026/men]
    test: [dgn-encephalitis-2026/dx, dgn-encephalitis-2026/icu]
    res: none
    hsv: [dgn-encephalitis-2026/vzv]
    oth: [dgn-encephalitis-2026/vzv]
    auto: [dgn-encephalitis-2026/auto]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Viral encephalitis and meningitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:enc', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever, headache,<br/>neurological signs"] --> enc{"Confusion, seizures or<br/>behaviour change?"}
  enc -->|no, viral meningitis<br/>on lumbar puncture| men["Relief of fever<br/>and pain"]
  enc -->|yes| now["Aciclovir by vein now; antibiotics<br/>until bacteria are ruled out"]
  now --> test["Lumbar puncture with PCR, MRI, EEG;<br/>intensive care"]
  test --> res{"Cause?"}
  res -->|herpes or varicella zoster| hsv["Continue aciclovir"]
  res -->|cytomegalovirus| oth["Ganciclovir<br/>or foscarnet"]
  res -->|none found| auto["Consider autoimmune<br/>encephalitis"]
```

Point at a box to see the recommendation behind it.

Treatment starts on suspicion and does not wait for results. For bacterial meningitis see [the first hour](../meningitis-first-hour/).
