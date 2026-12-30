---
title: 'Preventive iron for menstruating adolescents and women'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Choosing a population programme outside pregnancy and distinguishing prevention from treatment.'
  topic: 'Blood'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Anaemia' }, { name: 'Iron deficiency' }]
  specialties: [General practice, Haematology]
  systems: [Blood]
  stages: [Prevention]
  patients: [Adolescents, Women]
  boxes:
    start: [who-nutrition-2019/3A-4B-check]
    low: [who-nutrition-2019/3A-4B-check]
    treat: [who-nutrition-2019/3A-4B-check]
    rate: [who-nutrition-2019/3A-4B-daily, who-nutrition-2019/3A-4B-weekly]
    daily: [who-nutrition-2019/3A-4B-daily]
    week: [who-nutrition-2019/3A-4B-weekly]
    cycle: [who-nutrition-2019/3A-4B-weekly]
    skip: [who-nutrition-2019/3A-4B-daily, who-nutrition-2019/3A-4B-weekly]
    safe: [who-nutrition-2019/3A-4B-check]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventive iron for menstruating adolescents and women' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Nonpregnant menstruating<br/>adolescent or adult"] --> low{"Anaemia already<br/>diagnosed?"}
  low -->|yes| treat(["Assess and treat anaemia"])
  low -->|no| rate{"Anaemia in local<br/>nonpregnant women?"}
  rate -->|40% or higher| daily["Daily elemental iron 30–60 mg<br/>for three months each year"]
  rate -->|20% to below 40%| week["Weekly 60 mg elemental iron<br/>plus 2.8 mg folic acid"]
  week --> cycle["Three months on, three off<br/>then repeat"]
  rate -->|below 20%| skip(["Review individual risk"])
  daily --> safe(["Coordinate with malaria services<br/>where malaria is endemic"])
  cycle --> safe
```

These are population prevention regimens. A weekly programme also meets the prevalence criterion at 40% or higher. Avoid combining regimens. Switch to antenatal guidance if pregnancy begins.
