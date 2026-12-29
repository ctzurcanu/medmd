---
title: 'Signs that someone may think of suicide'
license: us-public-domain
diagram:
  summary: 'See the signs, then ask directly.'
  topic: Mental health and substance use
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Suicide' }, { name: 'Suicide prevention' }]
  specialties: [Psychiatry, General practice, Emergency medicine]
  systems: [Nervous system]
  stages: [Screening]
  patients: [Adults, Adolescents]
  boxes:
    see: [va-suicide-card-2024/direct]
    quiet: [va-suicide-card-2024/indirect]
    quiet2: [va-suicide-card-2024/indirect]
    prot: [va-suicide-card-2024/risk]
    means_: [va-suicide-card-2024/means]
    after: [va-suicide-card-2024/care]
    stay: none
    any: none
    ask_: none
    open_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Signs that someone may think of suicide' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  see{"Speaks of dying, gives a note,<br/>collects pills, looks for a weapon?"} -->|yes| stay["Stay with the person;<br/>get help now"]
  see -->|no| quiet["Withdrawn, no hope, feels trapped,<br/>a burden, guilty?"]
  quiet --> quiet2["Drinks more, reckless, angry,<br/>cannot sleep, suddenly changed?"]
  quiet2 --> any{"Any<br/>yes?"}
  any -->|yes| ask_["Ask plainly: do you think<br/>of killing yourself?"]
  any -->|no| open_["Leave the door open;<br/>ask again"]
  ask_ --> prot["What keeps you going?<br/>Who is with you?"]
  prot --> means_["Pills, weapons, rope at home?<br/>Put them out of reach"]
  stay --> means_
  means_ --> after["Call or write in<br/>the next days"]
  click ask_ "/diagrams/suicide-questions"
```

Point at a box to see the recommendation behind it.

“A burden”, staying with the person and the examples of means are general knowledge. If you are thinking about suicide yourself, contact your local emergency number or a crisis line now; [findahelpline.com](https://findahelpline.com/) lists lines by country.
