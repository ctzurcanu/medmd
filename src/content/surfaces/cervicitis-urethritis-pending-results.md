---
title: "Cervicitis or urethritis while results are pending"
license: ogl-canada
diagram:
  summary: "Weigh immediate treatment against waiting for test results using Canadian guidance."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervicitis" }, { name: "Urethritis" }]
  specialties: ["Sexual health", "Gynaecology", "Urology"]
  systems: ["Reproductive system", "Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    clinical: [phac-cervicitis-2026/cervix-assess, phac-urethritis-2026/urethra-assess]
    safety: [phac-stbbi-management-2025/stewardship-wait]
    plan: [phac-stbbi-management-2025/stewardship-wait]
    now: [phac-cervicitis-2026/cervix-assess, phac-urethritis-2026/urethra-assess, phac-stbbi-management-2025/stewardship-wait]
    target: [phac-stbbi-management-2025/stewardship-wait]
    site: [phac-cervicitis-2026/cervix-empiric, phac-urethritis-2026/urethra-empiric]
    cervix: [phac-cervicitis-2026/cervix-empiric]
    urethra: [phac-urethritis-2026/urethra-empiric]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cervicitis or urethritis while results are pending" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix", select: ["TA98FEMALE:A09.1.03.010"], view: front }
      - { id: femaleurethra, label: "Urethra", select: ["LOCAL:female:urethra"], view: front }
links:
  - { from: 'box:cervix', to: cervix, type: shown-on-body }
  - { from: 'box:urethra', to: femaleurethra, type: shown-on-body }
---

```mermaid
flowchart TD
  clinical["Assess severity, individual risk and likelihood of infection"]
  safety{"Clinically reasonable to wait?"}
  plan["Discuss avoiding sex, follow-up and time to results"]
  now{"Treat before results?"}
  target["Review results and select treatment by cause"]
  site{"Which syndrome?"}
  cervix["Consider covering gonorrhoea and chlamydia"]
  urethra["Cover gonorrhoea and chlamydia"]
  clinical --> safety
  safety -->|Yes| plan
  plan --> now
  safety -->|No| site
  now -->|Yes| site
  now -->|No| target
  site -->|Cervicitis| cervix
  site -->|Urethritis| urethra
```

For suspected uncomplicated cervicitis or urethritis. Check for pelvic inflammatory disease when assessing cervicitis. Waiting requires clinical judgement. Use current Canadian or local regimens when treatment is indicated.
