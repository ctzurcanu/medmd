---
title: 'When a newborn cannot feed directly at the breast'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How the neonatal team chooses an alternative feeding method while protecting milk supply.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Breastfeeding' }, { name: 'Low birth weight' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Newborns, Women]
  boxes:
    start: [who-baby-friendly-2018/5-6]
    safe: [who-baby-friendly-2018/9-preterm, who-baby-friendly-2018/9-term]
    neonatal: [who-baby-friendly-2018/9-preterm]
    preterm: [who-baby-friendly-2018/9-preterm, who-baby-friendly-2018/9-term]
    cup: [who-baby-friendly-2018/9-preterm]
    small: [who-nutrition-2019/1C-cup]
    term: [who-baby-friendly-2018/9-term]
    follow: [who-baby-friendly-2018/5-6, who-baby-friendly-2018/10]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'When a newborn cannot feed directly at the breast' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Support milk expression<br/>Assess the need for alternative feeds"] --> safe{"Safe to feed<br/>by mouth?"}
  safe -->|no or uncertain| neonatal(["Neonatal team selects<br/>a safe route"])
  safe -->|yes| preterm{"Preterm birth?"}
  preterm -->|yes| cup["Prefer cup or spoon over a bottle"]
  preterm -->|no| small{"Stable low-birth-weight<br/>infant at least 1 kg?"}
  small -->|yes| cup
  small -->|no| term["For a well term baby, discuss<br/>cup, spoon or bottle and teat"]
  cup --> follow(["Continue breastfeeding support<br/>and coordinate follow-up"])
  term --> follow
```

These oral options assume a clinically stable infant with safe swallowing and a medically indicated alternative feed. A sick infant or one weighing under 1 kg needs a specialist plan. For [preterm milk selection](../preterm-milk-choice/) consider gestational age, birth weight and access to human milk.
