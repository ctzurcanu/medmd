---
title: "HPV DNA results and cervical screening triage"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which positive HPV results call for additional triage in a programme with reliable follow-up."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervical cancer" }, { name: "Human papillomavirus infection" }]
  specialties: ["Gynaecology", "Public health"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Women"]
  boxes:
    positive: [who-cervical-2026/hpv-hiv, who-cervical-2026/hpv-rank]
    hiv: [who-cervical-2026/hpv-hiv]
    separate: [who-cervical-2026/hpv-hiv]
    group: [who-cervical-2026/hpv-rank]
    lowest: [who-cervical-2026/hpv-rank, who-cervical-2026/hpv-route]
    triage: [who-cervical-2026/hpv-triage]
    assess: [who-cervical-2026/hpv-route, who-cervical-2026/assessment]
    cancer: [who-cervical-2026/assessment]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HPV DNA results and cervical screening triage" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:positive', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  positive["Positive cervical HPV DNA screen"]
  hiv{"Living with HIV?"}
  separate["Triage with limited genotyping, colposcopy, visual inspection with acetic acid or cytology"]
  group["Use the highest risk group on extended genotyping"]
  lowest{"Only HPV 39, 51, 56 or 59?"}
  triage["Visual inspection with acetic acid or colposcopic impression"]
  assess["Assess visually for treatment eligibility"]
  cancer["Refer if cancer is suspected"]
  positive --> hiv
  hiv -->|Yes| separate
  hiv -->|No| group
  group --> lowest
  lowest -->|Group 1d only| triage
  lowest -->|Group 1a, 1b or 1c| assess
  triage -->|Positive| assess
  assess -->|Suspicious findings| cancer
```

This is WHO’s preferred extended-genotyping strategy for the general population when follow-up is high and ablation is available. Women with HIV have a separate pathway. Visual inspection with acetic acid for triage and visual assessment of suitability for treatment serve different purposes.
