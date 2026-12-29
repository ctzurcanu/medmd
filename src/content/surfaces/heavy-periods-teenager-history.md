---
title: 'Heavy periods in a teenager: what to ask'
license: cc-by-2.5
diagram:
  summary: 'May be the first sign of a bleeding disorder.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Menorrhagia' }, { name: 'Adolescent' }]
  specialties: [Gynaecology, Paediatrics, Haematology]
  systems: [Reproductive system, Blood]
  stages: [Diagnosis]
  patients: [Adolescents]
  boxes:
    now_: [ist-aub-2020/ane]
    first: [ist-aub-2020/cyc]
    heavy: [ist-aub-2020/scr]
    proc: [ist-aub-2020/scr]
    small: [ist-aub-2020/scr]
    hae: [ist-aub-2020/haem]
    priv_: [ist-aub-2020/priv]
    pcos_: [ist-aub-2020/pcos]
    betw: [ist-aub-2020/other]
    em: none
    two: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heavy periods in a teenager: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  now_{"Soaks a pad an hour, faint,<br/>pale, racing heart?"} -->|yes| em["Emergency"]
  now_ -->|no| first["Age at first period? How often,<br/>how long, how many pads?"]
  first --> heavy{"Heavy since<br/>the very first?"}
  heavy -->|yes| proc["Bled long after tooth removal<br/>or surgery?"]
  heavy -->|no| priv_
  proc --> small["Bruises, nosebleeds, gums?<br/>Bleeding in the family?"]
  small --> two{"One of the first, or two<br/>of the second?"}
  two -->|yes| hae["Blood specialist; test for<br/>von Willebrand"]
  two -->|no| priv_["Alone: could you be pregnant?<br/>Any contraception?"]
  hae --> priv_
  priv_ --> betw["Bleeding between periods?<br/>Discharge?"]
  betw --> pcos_["Acne, more hair, long gaps<br/>between periods?"]
  click small "/diagrams/bleeding-history"
  click em "/diagrams/acute-uterine-bleeding"
```

Point at a box to see the recommendation behind it.

The emergency signs and the signs of polycystic ovaries are general knowledge.
