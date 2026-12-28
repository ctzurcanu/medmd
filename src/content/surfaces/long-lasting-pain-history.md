---
title: 'Pain for months: the whole story'
license: us-public-domain
diagram:
  summary: 'Not only where it hurts, but what it takes away.'
  topic: "Bones, joints and pain"
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Chronic pain' }, { name: 'Pain measurement' }]
  specialties: [General practice, Palliative care, Anaesthesia]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    char_: [vadod-opioid-2022/char]
    tried_: [vadod-opioid-2022/tried]
    fun_: [vadod-opioid-2022/fun]
    bel_: [vadod-opioid-2022/bel]
    psy_: [vadod-opioid-2022/psy]
    soc_: [vadod-opioid-2022/soc]
    opi: [vadod-opioid-2022/risk]
    goal: [vadod-opioid-2022/fun]
    start: none
    help_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pain for months: the whole story' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pain for more<br/>than 3 months"] --> char_["Where, since when, how does it feel?<br/>Day and night, better, worse?"]
  char_ --> tried_["What have you tried,<br/>and what did it do?"]
  tried_ --> fun_["What can you no longer do:<br/>sleep, work, family, friends?"]
  fun_ --> bel_["What do you think<br/>it comes from?"]
  bel_ --> psy_{"So bad that you<br/>want to die?"}
  psy_ -->|yes| help_["Safety first:<br/>help today"]
  psy_ -->|no| soc_["Mood, fear of moving,<br/>work, housing?"]
  soc_ --> opi["Opioids: overdose or addiction before?<br/>Sleeping tablets, alcohol?"]
  opi --> goal["One goal in daily life,<br/>not “zero pain”"]
  click help_ "/diagrams/suicide-questions"
```

Point at a box to see the recommendation behind it.

“More than 3 months” and “not zero pain” are general knowledge.
