---
title: 'Necrotising enterocolitis in preterm babies'
license: cc-by-nc-4.0
diagram:
  summary: 'Swollen belly in a tiny baby.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Necrotising enterocolitis' }]
  specialties: [Neonatology, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    now: [tns-nec-2021/stop, tns-nec-2021/ab]
    xr: none
    hole: [tns-nec-2021/surg]
    surg: [tns-nec-2021/surg]
    stage: [tns-nec-2021/one, tns-nec-2021/two]
    one: [tns-nec-2021/one]
    two: [tns-nec-2021/two]
    feed: [tns-nec-2021/two]
    prev: [tns-nec-2021/milk, tns-nec-2021/five]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Necrotising enterocolitis in preterm babies' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Preterm baby: swollen belly, green<br/>or bloody stomach fluid, blood in stool"] --> now["Stop feeding, stomach tube,<br/>antibiotics, now"]
  now --> xr["X-ray of the belly,<br/>again every 6–12 hours"]
  xr --> hole{"Free air, or worse<br/>in spite of this?"}
  hole -->|yes| surg["Surgeon: operation<br/>or drain"]
  hole -->|no| stage{"Air in the wall<br/>of the bowel?"}
  stage -->|"no, only suspected"| one["Stop after 2–3 days<br/>when well"]
  stage -->|yes| two["Antibiotics 10–14 days,<br/>bowel rest 7 days or more"]
  two --> feed["Feed slowly again,<br/>best with breast milk"]
  one --> feed
  feed --> prev["To prevent: own or donor milk;<br/>short first antibiotics"]
```

Point at a box to see the recommendation behind it.

Signs and the times of the X-rays are general knowledge.
