---
title: 'Pregnancy care week by week'
license: us-public-domain
diagram:
  summary: 'The main checks from the first visit to after the birth.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pregnancy' }]
  specialties: [Obstetrics, Midwifery, General practice]
  systems: [Reproductive system]
  stages: [Screening, Follow-up]
  patients: [Pregnant women]
  boxes:
    start: [va-pregnancy-2023/first, va-pregnancy-2023/men]
    nipt: [va-pregnancy-2023/nipt, va-pregnancy-2023/twin]
    risk: [va-pregnancy-2023/asp]
    asp: [va-pregnancy-2023/asp, va-pregnancy-2023/dose]
    vis: [va-pregnancy-2023/vis]
    mid: [va-pregnancy-2023/mid]
    late: [va-pregnancy-2023/late]
    born: [va-pregnancy-2023/41]
    ind: [va-pregnancy-2023/41]
    post: [va-pregnancy-2023/post]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pregnancy care week by week' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["First visit: blood tests, ultrasound,<br/>mood, tobacco and alcohol"] --> nipt["Offer cell-free<br/>DNA screening"]
  nipt --> risk{"Risk of<br/>pre-eclampsia?"}
  risk -->|yes| asp["Aspirin before<br/>16 weeks"]
  risk -->|no| vis["Visits every 4 weeks<br/>until 28 weeks"]
  asp --> vis
  vis --> mid["24–28 weeks: glucose, anaemia,<br/>anti-D; whooping cough vaccine"]
  mid --> late["36 weeks: baby's position,<br/>group B strep test"]
  late --> born{"Born by<br/>41 weeks?"}
  born -->|no| ind["Offer a<br/>planned birth"]
  born -->|yes| post["Contact within 3 weeks,<br/>full visit by 12 weeks"]
  ind --> post
```

Point at a box to see the recommendation behind it.

This is the schedule for an uncomplicated pregnancy in the health services of the United States; other countries have other schedules.
