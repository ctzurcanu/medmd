---
title: 'Breastfeeding during and after Ebola virus disease'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How specialist teams support an exposed child, arrange replacement feeds and assess readiness to resume breastfeeding.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Ebola virus disease' }, { name: 'Breastfeeding' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Women, Infants, Children]
  boxes:
    start: [who-ebola-feeding-2020/9]
    both: [who-ebola-feeding-2020/9, who-ebola-feeding-2020/11]
    exception: [who-ebola-feeding-2020/11]
    specialist: [who-ebola-feeding-2020/11]
    stop: [who-ebola-feeding-2020/9, who-ebola-feeding-2020/11]
    contact: [who-ebola-feeding-2020/10]
    recovered: [who-ebola-feeding-2020/12]
    tests: [who-ebola-feeding-2020/12]
    continueCare: [who-ebola-feeding-2020/12]
    resume: [who-ebola-feeding-2020/12]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Breastfeeding during and after Ebola virus disease' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Acute Ebola suspected or confirmed<br/>in mother or breastfed child<br/>Involve the treatment centre now"] --> both{"Both confirmed<br/>to have Ebola?"}
  both -->|yes| exception{"Infant under 6 months<br/>without safe replacement<br/>feeding or adequate care?"}
  exception -->|yes| specialist(["Specialists may consider keeping<br/>the pair together to breastfeed"])
  exception -->|no| stop["Stop breastfeeding and separate<br/>Provide suitable substitute feeds"]
  both -->|no| stop
  stop --> contact["Monitor exposed children without<br/>confirmed disease for 21 days<br/>if maternal Ebola is confirmed"]
  contact --> recovered["After maternal recovery and<br/>clearance from blood, check milk"]
  recovered --> tests{"Two consecutive negative<br/>milk tests 24 hours apart?"}
  tests -->|no| continueCare(["Continue replacement feeding"])
  tests -->|yes| resume(["Support resumption if desired"])
```

The recovery checks apply to mothers who had Ebola. If maternal infection is excluded, reassess feeding with the outbreak team. WHO rates the evidence as very low certainty.
