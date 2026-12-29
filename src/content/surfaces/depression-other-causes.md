---
title: 'Depressed: what else could it be?'
license: us-public-domain
diagram:
  summary: 'Questions before the first treatment.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Depressive disorder, major' }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [va-mdd-2022/dsm]
    safe_: [va-mdd-2022/risk]
    body_: [va-mdd-2022/med]
    sub_: [va-mdd-2022/med]
    voice: [va-mdd-2022/psy]
    past_: [va-mdd-2022/past]
    fam_: [va-mdd-2022/past]
    day_: [va-mdd-2022/past]
    phq_: [va-mdd-2022/phq]
    now_: none
    high: none
    bip: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Depressed: what else could it be?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Low mood or no joy for 2 weeks,<br/>with other signs"] --> safe_{"Thoughts of suicide, of harming<br/>others, earlier attempt?"}
  safe_ -->|yes| now_["Safety first,<br/>today"]
  safe_ -->|no| body_["Cold, heavier, numb feet, lasting pain?<br/>Thyroid, B12, chronic illness"]
  body_ --> sub_["Alcohol, drugs,<br/>new medicines?"]
  sub_ --> high{"Ever days of little sleep, much<br/>energy, too many plans?"}
  high -->|yes| bip["Maybe bipolar: not an<br/>antidepressant alone"]
  high -->|no| voice["Voices, or beliefs<br/>others find strange?"]
  voice --> past_["Treated before? What<br/>helped, what did not?"]
  past_ --> fam_["Mood illness in<br/>the family?"]
  fam_ --> day_["Work, home, friends:<br/>what still goes?"]
  day_ --> phq_["PHQ-9 now and later,<br/>to compare"]
  click now_ "/diagrams/suicide-questions"
  click bip "/diagrams/bipolar-depression"
  click phq_ "/diagrams/depression-first-treatment"
```

Point at a box to see the recommendation behind it.

The question about bipolar illness and the bodily signs are general knowledge; the card read does not list them.
