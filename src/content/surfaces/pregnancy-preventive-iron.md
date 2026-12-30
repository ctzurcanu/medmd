---
title: 'Preventive iron and folic acid during pregnancy'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When daily supplementation is appropriate and which safeguards are needed before switching to a weekly schedule.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Anaemia' }, { name: 'Iron deficiency' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Blood]
  stages: [Prevention]
  patients: [Pregnant women]
  boxes:
    start: [who-maternal-2025/iron-check]
    low: [who-maternal-2025/iron-check]
    treat: none
    daily: [who-maternal-2025/iron-prevent]
    side: [who-maternal-2025/iron-weekly]
    routine: [who-maternal-2025/iron-prevent]
    prevalence: [who-maternal-2025/iron-weekly, who-maternal-2025/iron-check]
    week: [who-maternal-2025/iron-weekly]
    follow: [who-maternal-2025/iron-check]
    review: [who-maternal-2025/iron-weekly, who-maternal-2025/iron-check]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventive iron and folic acid during pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pregnancy<br/>Check haemoglobin"] --> low{"Anaemia diagnosed?"}
  low -->|yes| treat(["Assess and treat anaemia"])
  low -->|no| daily["Daily oral prevention<br/>30–60 mg elemental iron<br/>and 0.4 mg folic acid"]
  daily --> side{"Unacceptable<br/>side effects?"}
  side -->|no| routine(["Continue daily prevention"])
  side -->|yes| prevalence{"Local gestational anaemia<br/>below 20% and monitoring<br/>available?"}
  prevalence -->|yes| week["Alternative once weekly<br/>120 mg elemental iron<br/>and 2.8 mg folic acid"]
  week --> follow(["Monitor haemoglobin<br/>throughout pregnancy"])
  prevalence -->|no| review(["Review intolerance with the<br/>antenatal team before changing"])
  click treat "/diagrams/iron-deficiency-pregnancy"
```

The weekly regimen replaces the daily preventive tablets. Verify the elemental iron content and folic acid units. Confirm the cause of anaemia before applying an iron-deficiency treatment pathway.
