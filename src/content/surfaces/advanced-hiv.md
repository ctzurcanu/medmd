---
title: "Advanced HIV disease: finding it and starting treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "The CD4 count, the package of care, and when antiretrovirals start with another infection."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: HIV infections }, { name: AIDS-related opportunistic infections }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents, Children]
  boxes:
    start: [who-ahd-2025/cd4, who-ahd-2025/stage]
    low: [who-ahd-2025/cd4]
    std: [who-ahd-2025/art-rapid]
    pack: [who-ahd-2025/package]
    men: [who-ahd-2025/art-tb, who-ahd-2025/art-crypto]
    crypto: none
    tbm: [who-ahd-2025/art-tb]
    tb: [who-ahd-2025/art-rapid, who-ahd-2025/art-tb]
    within: [who-ahd-2025/art-tb]
    susp: [who-ahd-2025/art-rapid]
    now: [who-ahd-2025/art-rapid]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Advanced HIV disease: finding it and starting treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
      - { id: brain, label: "Brain", latin: "encephalon", select: ["ZA:collection:Brain"], view: side }
links:
  - { from: 'box:tb', to: lungs, type: shown-on-body }
  - { from: 'box:men', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person of 5 or older with HIV: CD4 count, or clinical stage without it"]
  low{"200 cells/mm³ or less?"}
  std(["Rapid antiretroviral treatment"])
  pack["Package: opportunistic infections, rapid treatment, adherence"]
  men{"Meningitis?"}
  crypto(["Cryptococcal: see its diagram"])
  tbm(["Tuberculous: antiretrovirals after 4 to 8 weeks"])
  tb{"Tuberculosis?"}
  within(["Confirmed: antiretrovirals within 2 weeks of its treatment"])
  susp(["Suspected: start now, visit within 7 days"])
  now(["No signs: start now, also on the same day"])
  start --> low
  low -->|"no"| std
  low -->|"yes"| pack
  pack --> men
  men -->|"cryptococcal"| crypto
  men -->|"tuberculous"| tbm
  men -->|"no"| tb
  tb -->|"confirmed"| within
  tb -->|"suspected"| susp
  tb -->|"no"| now
  click crypto "/diagrams/cryptococcal-meningitis-hiv"
```
