---
title: "Cryptococcal meningitis with HIV: treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Lumbar puncture, three phases of antifungal treatment, and the wait for antiretrovirals."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Meningitis, cryptococcal" }, { name: HIV infections }]
  specialties: [Infectious diseases, Neurology]
  systems: [Nervous system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents, Children]
  boxes:
    start: [who-ahd-2025/lp]
    found: [who-ahd-2025/lp]
    other: [who-ahd-2025/lp]
    have: [who-ahd-2025/induction, who-ahd-2025/induction-alt]
    ind: [who-ahd-2025/induction, who-ahd-2025/steroids]
    alt: [who-ahd-2025/induction-alt, who-ahd-2025/steroids]
    wait: [who-ahd-2025/art-crypto]
    cons: [who-ahd-2025/consolidation]
    main: [who-ahd-2025/maintenance]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cryptococcal meningitis with HIV: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: meninges, label: "Meninges", latin: "meninges", select: ["ZA:collection:Meninges"], view: side }
      - { id: lumbar-spine, label: "Lumbar vertebrae", latin: "vertebrae lumbales", select: ["ZA:collection:Lumbar vertebrae"], view: back }
links:
  - { from: 'box:ind', to: meninges, type: shown-on-body }
  - { from: 'box:start', to: lumbar-spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lumbar puncture: opening pressure and rapid antigen test"]
  found{"Antigen found?"}
  other(["Look for another cause"])
  have{"All three drugs available?"}
  ind["Liposomal amphotericin B once, flucytosine and fluconazole for 14 days"]
  alt["Another recommended combination"]
  wait(["Antiretrovirals after 4 to 6 weeks"])
  cons["Fluconazole 800 mg a day for 8 weeks"]
  main(["Fluconazole 200 mg a day until CD4 over 200 and virus suppressed"])
  start --> found
  found -->|"no"| other
  found -->|"yes"| have
  have -->|"yes"| ind
  have -->|"no"| alt
  ind --> cons
  alt --> cons
  ind --> wait
  alt --> wait
  cons --> main
```

No routine corticosteroids during the first phase. Doses shown are for adults.
