---
title: 'Reaction to an iron infusion'
license: cc-by-nc-4.0
diagram:
  summary: 'Most are mild. Stop, look, decide.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Infusion reaction' }]
  specialties: [Haematology, Emergency medicine]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [can-iron-2019/staff, can-iron-2019/time]
    react: none
    fin: [can-iron-2019/dex]
    stop: none
    sev: [can-iron-2019/adr]
    adr: [can-iron-2019/adr]
    mild: none
    gone: [can-iron-2019/hc]
    slow: [can-iron-2019/again]
    other: [can-iron-2019/hc, can-iron-2019/again]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Reaction to an iron infusion' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Iron infusion: trained staff,<br/>slow at the beginning"] --> react{"Any<br/>complaint?"}
  react -->|no| fin["Go on;<br/>watch after"]
  react -->|yes| stop["Stop the drip; look at breathing,<br/>pressure, skin"]
  stop --> sev{"Wheeze, swelling of the face<br/>or low pressure?"}
  sev -->|yes| adr["Anaphylaxis: adrenaline<br/>into the thigh; call for help"]
  sev -->|no| mild["Flushing, tight chest, back pain:<br/>wait 15 minutes"]
  mild --> gone{"Gone?"}
  gone -->|yes| slow["Discuss starting again<br/>at half the speed"]
  gone -->|no| other["Fluids, perhaps hydrocortisone;<br/>another product next time"]
```

Point at a box to see the recommendation behind it.

The 15 minutes are general knowledge. Old antihistamines such as diphenhydramine can make a mild reaction look worse (general knowledge). See [anaphylaxis](../anaphylaxis/).
