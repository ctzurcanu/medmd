---
title: 'Children after cancer? Before treatment'
license: cc-by-nc-4.0
diagram:
  summary: 'Choices for women, within days.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fertility preservation' }]
  specialties: [Gynaecology, Oncology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [eshre-fp-2020/talk]
    want: [eshre-fp-2020/talk]
    no2: none
    time: none
    egg: [eshre-fp-2020/egg, eshre-fp-2020/anta]
    tis: [eshre-fp-2020/tis]
    rad: [eshre-fp-2020/move]
    move: [eshre-fp-2020/move]
    chemo: [eshre-fp-2020/gnrh]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Children after cancer? Before treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cancer treatment that can<br/>harm the ovaries"] --> want{"Children perhaps<br/>wanted?"}
  want -->|no| no2["Contraception during<br/>treatment"]
  want -->|yes| time{"About 2 weeks<br/>available?"}
  time -->|yes| egg["Stimulate, then freeze<br/>eggs or embryos"]
  time -->|"no, or a girl"| tis["Freeze ovarian<br/>tissue"]
  egg --> rad{"Radiation of<br/>the pelvis?"}
  tis --> rad
  rad -->|yes| move["Move the ovaries<br/>out of the field"]
  rad -->|no| chemo["Chemotherapy; GnRH agonist<br/>in addition with breast cancer"]
```

Point at a box to see the recommendation behind it.

Two weeks, girls before puberty and contraception are general knowledge. Men: freeze sperm before the first treatment.
