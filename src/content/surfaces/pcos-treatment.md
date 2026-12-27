---
title: 'Polycystic ovary syndrome: treatment and follow-up'
license: cc-by-nc-4.0
diagram:
  summary: 'What helps for cycles and hair, for weight and glucose, and for becoming pregnant.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Polycystic ovary syndrome' }]
  specialties: [Gynaecology, Endocrinology, General practice]
  systems: [Reproductive system, Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Women]
  boxes:
    start: none
    check: [pcos-2023/1.8.3, pcos-2023/1.8.4, pcos-2023/1.9.3, pcos-2023/1.9.9]
    goal: [pcos-2023/4.2.1, pcos-2023/4.3.1, pcos-2023/5.3.1]
    pill: [pcos-2023/4.2.1]
    six: [pcos-2023/4.6.1]
    anti: [pcos-2023/4.6.1]
    met: [pcos-2023/4.3.1]
    letro: [pcos-2023/5.3.1]
    gona: [pcos-2023/5.5.5, pcos-2023/5.6.1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Polycystic ovary syndrome: treatment and follow-up' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:letro', to: ovaries, type: shown-on-body }
  - { from: 'box:gona', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Polycystic ovary<br/>syndrome"] --> check["Glucose test every 1 to 3 years,<br/>blood pressure every year"]
  check --> goal{"What matters<br/>most now?"}
  goal -->|cycles or excess hair| pill["Combined<br/>contraceptive pill"]
  pill --> six{"Hair better<br/>after 6 months?"}
  six -->|no| anti["Add an anti-androgen, with<br/>effective contraception"]
  goal -->|weight and glucose| met["Metformin, with a body<br/>mass index of 25 or more"]
  goal -->|pregnancy| letro["Letrozole to<br/>induce ovulation"]
  letro -->|fails| gona["Gonadotrophins, or<br/>laparoscopic ovarian surgery"]
```

Point at a box to see the recommendation behind it.

This part covers medicines. No one type or dose of pill can be recommended over the others; preparations with 35 µg of ethinylestradiol and cyproterone come second because of the risk of thrombosis.
