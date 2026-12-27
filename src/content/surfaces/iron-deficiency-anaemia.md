---
title: 'Iron deficiency anaemia'
license: cc-by-nc-4.0
diagram:
  summary: 'Who needs gastroscopy and colonoscopy, how iron is given, and what to do when it returns.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Anaemia, iron-deficiency' }]
  specialties: [Gastroenterology, General practice, Haematology]
  systems: [Blood and immune, Digestive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [bsg-ida-2021/confirm]
    first: [bsg-ida-2021/first]
    iron: [bsg-ida-2021/start, bsg-ida-2021/oral]
    who: [bsg-ida-2021/scope, bsg-ida-2021/young, bsg-ida-2021/ymen]
    scope: [bsg-ida-2021/scope, bsg-ida-2021/frail]
    young: [bsg-ida-2021/young]
    resp: [bsg-ida-2021/mon]
    cont: [bsg-ida-2021/mon]
    iv: [bsg-ida-2021/iv]
    neg: [bsg-ida-2021/small]
    caps: [bsg-ida-2021/small]
    foll: [bsg-ida-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Iron deficiency anaemia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:scope', to: stomach, type: shown-on-body }
  - { from: 'box:scope', to: large-intestine, type: shown-on-body }
  - { from: 'box:caps', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Anaemia, with low<br/>ferritin"] --> first["Urine test and<br/>coeliac screening"]
  first --> iron["Start iron now:<br/>one tablet a day"]
  iron --> who{"Who?"}
  who -->|men, women after<br/>the menopause| scope["Gastroscopy and<br/>colonoscopy"]
  who -->|young women| young["Further tests only with<br/>features of concern"]
  scope --> resp{"Haemoglobin rises<br/>within 4 weeks?"}
  young --> resp
  resp -->|yes| cont["Continue 3 months after<br/>haemoglobin is normal"]
  cont --> foll["Blood count, perhaps<br/>every 6 months"]
  foll -->|returns| neg{"Endoscopies<br/>negative?"}
  resp -->|no, or not tolerated| iv["Consider iron<br/>by injection"]
  iv --> neg
  neg -->|yes| caps["Capsule endoscopy; check<br/>the renal tract"]
```

Point at a box to see the recommendation behind it.

If a colonoscopy is imminent, iron waits until after it. Frail people and those with serious illness decide with their doctor whether invasive tests are worth it.
