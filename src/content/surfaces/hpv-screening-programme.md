---
title: "Choosing HPV genotyping for a screening programme"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How treatment capacity and follow-up rates guide the choice of HPV DNA testing strategy."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervical cancer" }, { name: "Human papillomavirus infection" }]
  specialties: ["Gynaecology", "Public health"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Women"]
  boxes:
    services: [who-cervical-2026/capacity]
    build: [who-cervical-2026/capacity]
    rates: [who-cervical-2026/capacity]
    high: [who-cervical-2026/capacity]
    type: [who-cervical-2026/genotype]
    short: [who-cervical-2026/fewer-visits]
    all: [who-cervical-2026/fewer-visits]
    eight: [who-cervical-2026/fewer-visits]
    eligible: [who-cervical-2026/assessment]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing HPV genotyping for a screening programme" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:services', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  services{"Enough capacity for ablative treatment?"}
  build["Establish treatment services before screening"]
  rates["Estimate completion at each step of care"]
  high{"At least 60% at every step?"}
  type["Choose limited or extended genotyping"]
  short["Reduce the number of visits"]
  all["Consider all 12 carcinogenic types for treatment assessment"]
  eight["Or target the eight types in groups 1a to 1c"]
  eligible["Check eligibility before any treatment"]
  services -->|No| build
  services -->|Yes| rates
  rates --> high
  high -->|Yes| type
  high -->|No| short
  short --> all
  short --> eight
  all --> eligible
  eight --> eligible
  type --> eligible
```

For general-population cervical screening programmes with trained treatment teams. WHO uses 60% as an approximate planning threshold. The lower follow-up strategies reduce missed treatment but may increase overtreatment. Every treatment candidate needs a visual eligibility check and referral if cancer is suspected.
