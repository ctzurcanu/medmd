---
title: 'Sex with a long illness: how to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Few patients raise it; ask as part of care.'
  topic: Hormones
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Sexual dysfunction, physiological' }, { name: 'Chronic disease' }]
  specialties: [General practice, Psychiatry, Cardiology, Oncology]
  systems: [Reproductive system, Whole body]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    open_: [ips-sex-medical-2022/ill]
    before_: [ips-sex-medical-2022/pre]
    what: [ips-sex-medical-2022/dys]
    body_: [ips-sex-medical-2022/body]
    drug_: [ips-sex-medical-2022/drug]
    fear_: [ips-sex-medical-2022/fear]
    self_: [ips-sex-medical-2022/self]
    pair_: [ips-sex-medical-2022/pair]
    mood_: [ips-sex-medical-2022/mood]
    want: none
    later: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sex with a long illness: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  open_["Many people with this illness<br/>notice changes in sex. And you?"] --> want{"Wants to<br/>talk?"}
  want -->|no| later["Fine; the offer<br/>stays open"]
  want -->|yes| before_["How was it before<br/>the illness?"]
  before_ --> what["What changed: desire, arousal,<br/>orgasm, pain?"]
  what --> body_["Morning erections?<br/>Dryness, pain, leaking?"]
  body_ --> drug_["Changed after a new<br/>medicine?"]
  drug_ --> fear_["Afraid of harm, such as<br/>a heart attack?"]
  fear_ --> self_["How do you feel about<br/>your body now?"]
  self_ --> pair_["Do you talk about it<br/>as a couple?"]
  pair_ --> mood_["Low mood,<br/>worry?"]
  click what "/diagrams/sexual-problem-history"
  click drug_ "/diagrams/new-symptom-from-a-medicine"
```

Point at a box to see the recommendation behind it.

The opening sentence and the offer to come back are general knowledge.
