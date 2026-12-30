---
title: 'Malaria prevention in pregnancy in endemic Africa'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to combine insecticide-treated nets with assessment for intermittent preventive treatment outside HIV care.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malaria' }]
  specialties: [Obstetrics, Infectious diseases]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Pregnant women]
  boxes:
    start: [who-maternal-2025/malaria-nets]
    hiv: [who-maternal-2025/malaria-SP]
    individual: [who-maternal-2025/malaria-SP]
    eligible: [who-maternal-2025/malaria-SP, who-maternal-2025/malaria-folate]
    review: [who-maternal-2025/malaria-SP]
    trimester: [who-maternal-2025/malaria-SP]
    later: [who-maternal-2025/malaria-SP]
    offer: [who-maternal-2025/malaria-SP]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Malaria prevention in pregnancy in endemic Africa' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Promote insecticide-treated nets<br/>and prompt care for illness"] --> hiv{"HIV present or<br/>status uncertain?"}
  hiv -->|yes| individual(["Use current specialist HIV and<br/>malaria prevention guidance"])
  hiv -->|no| eligible{"Eligible for intermittent<br/>sulfadoxine-pyrimethamine<br/>under local protocol?"}
  eligible -->|no| review(["Review other prevention needs"])
  eligible -->|yes| trimester{"Second trimester<br/>or later?"}
  trimester -->|no| later(["Plan the first eligible visit<br/>in the second trimester"])
  trimester -->|yes| offer(["Aim for at least three doses<br/>at least one month apart"])
```

Check contraindications, concurrent medicines and local transmission criteria. Daily folic acid doses of 5 mg or more can interfere with sulfadoxine-pyrimethamine. The [September 2026 malaria update](https://www.who.int/publications/i/item/guidelines-for-malaria) changed advice for pregnant women with HIV. This chart excludes that regimen.
