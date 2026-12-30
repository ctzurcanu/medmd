---
title: 'Choosing rehydration fluid in childhood wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How shock, nutritional oedema, suspected cholera and profuse watery diarrhoea affect fluid choice at 6–59 months.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Dehydration' }, { name: 'Diarrhoea' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B6]
    shock: [who-wasting-2023/B1, who-wasting-2023/B6]
    emergency: [who-wasting-2023/B1, who-wasting-2023/B6]
    severe: [who-wasting-2023/B7, who-wasting-2023/B8]
    ors: [who-wasting-2023/B8, who-wasting-2023/6.3]
    hospital: [who-wasting-2023/B2a, who-wasting-2023/B2-remarks]
    cholera: [who-wasting-2023/6.3]
    available: [who-wasting-2023/B7, who-wasting-2023/B7-remarks]
    resomal: [who-wasting-2023/B7, who-wasting-2023/B7-remarks]
    check: [who-wasting-2023/B6, who-wasting-2023/B7-remarks]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Choosing rehydration fluid in childhood wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gut, label: Small intestine, select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:cholera', to: gut, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Dehydrated child aged 6–59 months<br/>with wasting or nutritional oedema"] --> shock{"Signs of shock?"}
  shock -->|yes| emergency(["Emergency shock treatment now<br/>This fluid choice does not apply"])
  shock -->|no| severe{"Severe wasting or<br/>nutritional oedema?"}
  severe -->|no| ors["Standard low-osmolarity<br/>oral rehydration solution"]
  severe -->|yes| hospital["Admit for supervised care"]
  hospital --> cholera{"Suspected cholera or<br/>profuse watery diarrhoea?"}
  cholera -->|yes| ors
  cholera -->|no| available{"ReSoMal available<br/>in the facility?"}
  available -->|no| ors
  available -->|yes| resomal["Prefer supervised ReSoMal"]
  resomal --> check(["Recheck hydration frequently<br/>Watch for fluid overload"])
  ors --> check
```

ReSoMal is a rehydration solution for malnourished children. Never send it home with caregivers. Prepare standard low-osmolarity oral rehydration solution without extra dilution. Continue breastfeeding. Trained staff must reassess the child throughout care.
