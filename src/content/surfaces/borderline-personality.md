---
title: 'Borderline personality disorder'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Strong feelings, fear of being left, self-harm.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Borderline personality disorder' }]
  specialties: [Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: [ips-bpd-2023/dx]
    dang: [ips-bpd-2023/suic]
    safe: [ips-bpd-2023/suic, ips-bpd-2023/benzo]
    say: [ips-bpd-2023/dx]
    crisis: [ips-bpd-2023/cold]
    ther: [ips-bpd-2023/psy, ips-bpd-2023/dbt]
    other: [ips-bpd-2023/med]
    med: [ips-bpd-2023/med, ips-bpd-2023/benzo]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Borderline personality disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Mood changes within hours, stormy relations,<br/>emptiness, self-harm"] --> dang{"Plan for suicide or<br/>dangerous wound?"}
  dang -->|yes| safe["Emergency help now; short stay,<br/>with a clear plan"]
  dang -->|no| say["Say the diagnosis kindly:<br/>most get better"]
  safe --> say
  say --> crisis["Write a crisis plan: signs, exercise,<br/>cold water, people to call"]
  crisis --> ther["Therapy for at least a year,<br/>such as DBT"]
  ther --> other{"Depression, ADHD, stress disorder<br/>or addiction too?"}
  other -->|yes| med["Treat that as well"]
  other -->|no| go["No medicine needed<br/>for the disorder itself"]
```

Point at a box to see the recommendation behind it.

The short stay, a year of therapy and the good outlook are general knowledge. If you think of suicide, call your emergency number or a crisis line now.
