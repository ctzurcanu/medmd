---
title: 'Preventive deworming outside pregnancy'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How local worm prevalence sets the frequency for children and nonpregnant women.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Helminth infections' }]
  specialties: [Infectious diseases, Public health]
  systems: [Digestive system]
  stages: [Prevention]
  patients: [Children, Adolescents, Women]
  boxes:
    start: [who-nutrition-2019/6C-child, who-nutrition-2019/6C-women]
    group: [who-nutrition-2019/6C-child, who-nutrition-2019/6C-women]
    child: [who-nutrition-2019/6C-child]
    check: [who-nutrition-2019/6C-women, who-nutrition-2019/6C-use]
    assess: [who-nutrition-2019/6C-use]
    women: [who-nutrition-2019/6C-women]
    rate: [who-nutrition-2019/6C-women, who-nutrition-2019/6C-child]
    annual: [who-nutrition-2019/6C-women, who-nutrition-2019/6C-child]
    twice: [who-nutrition-2019/6C-women, who-nutrition-2019/6C-child]
    skip: [who-nutrition-2019/6C-women, who-nutrition-2019/6C-child]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventive deworming outside pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gut, label: Small intestine, select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: gut, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Community prevention of<br/>soil-transmitted worms"] --> group{"Target population?"}
  group -->|1–12 years| child["Use baseline prevalence<br/>among children"]
  group -->|women aged 15–49| check{"Confirmed not<br/>pregnant?"}
  check -->|no or unclear| assess(["Clarify pregnancy and use<br/>antenatal criteria if pregnant"])
  check -->|yes| women["Use prevalence among women"]
  women --> rate{"Baseline prevalence?"}
  child --> rate
  rate -->|20–50%| annual(["Offer annual deworming"])
  rate -->|over 50%| twice(["Offer deworming twice yearly"])
  rate -->|below 20%| skip(["Mass treatment threshold<br/>is not met"])
```

Use age-appropriate treatment under the local programme. Children aged 12–23 months require a lower albendazole dose. Promote handwashing, footwear and safe sanitation. [Pregnancy deworming](../pregnancy-deworming/) uses additional criteria.
