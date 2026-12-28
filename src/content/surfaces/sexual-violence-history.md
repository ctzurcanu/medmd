---
title: 'After sexual violence: how to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'One time, slowly, only what is needed.'
  topic: Emergencies and surgery
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Sex offenses' }, { name: 'Rape' }]
  specialties: [Emergency medicine, Gynaecology, Psychiatry]
  systems: [Reproductive system, Nervous system]
  stages: [Diagnosis]
  patients: [Women, Adults]
  boxes:
    start: none
    inj: [ips-sv-2023/aid]
    aid: [ips-sv-2023/aid]
    priv: [ips-sv-2023/priv, ips-sv-2023/sep]
    bel: [ips-sv-2023/list]
    cons: [ips-sv-2023/cons]
    hist: [ips-sv-2023/hist]
    med: none
    now: none
    mind: [ips-sv-2023/mind, ips-sv-2023/supp]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'After sexual violence: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tells of sexual<br/>violence"] --> inj{"Bleeding or<br/>badly hurt?"}
  inj -->|yes| aid["Treat first"]
  inj -->|no| priv["Quiet room, apart from<br/>companions and police"]
  aid --> priv
  priv --> bel["I believe you. You decide what<br/>you tell and what we do"]
  bel --> cons["Ask consent for each step:<br/>examination, evidence, police"]
  cons --> hist["When, who, how many, which contact,<br/>drugs, violence; own words, written down"]
  hist --> med["Last period, contraception, washed since,<br/>allergies, vaccines"]
  med --> now["Within 72 hours: prevention of HIV,<br/>pregnancy, infections"]
  now --> mind["Thoughts of suicide? Safe place tonight?<br/>Someone to stay, next visit"]
```

Point at a box to see the recommendation behind it.

The sentence of belief, the medical questions and the 72 hours are general knowledge. Emergency contraception works up to 5 days. The law on reporting differs between countries.
