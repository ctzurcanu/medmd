---
title: 'Iodised salt and temporary iodine support'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When very low household access calls for additional support in pregnancy and during complementary feeding.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Iodine deficiency' }]
  specialties: [General practice, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Women, Infants, Children]
  boxes:
    start: [who-nutrition-2019/IB-salt]
    policy: [who-nutrition-2019/IB-salt]
    low: [who-nutrition-2019/4B-iodine]
    support: [who-nutrition-2019/4B-iodine, who-nutrition-2019/2F-iodine]
    pregnant: [who-nutrition-2019/4B-iodine]
    infant: [who-nutrition-2019/2F-iodine]
    review: [who-nutrition-2019/IB-salt]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Iodised salt and temporary iodine support' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review iodine status and access<br/>to iodised food-grade salt"] --> policy["Include household and<br/>food-processing salt"]
  policy --> low{"Household access<br/>below 20%?"}
  low -->|yes| support["Expand iodisation and provide<br/>temporary iodine support"]
  support --> pregnant["Pregnancy<br/>Provide an iodine supplement"]
  support --> infant["6–23 months<br/>Supplement or use fortified<br/>complementary foods"]
  low -->|no| review(["Review remaining gaps<br/>and monitor iodine status"])
  pregnant --> review
  infant --> review
```

Adjust fortification to local iodine status as salt intake falls. Do not encourage extra salt intake. If services cannot reach pregnant women, consider wider coverage of women of reproductive age.
