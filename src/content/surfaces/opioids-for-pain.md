---
title: "Opioids for pain: starting and reviewing"
license: cdc-public-domain
diagram:
  summary: "Treatments without opioids first, a careful start, and regular review."
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Pain }, { name: Chronic pain }, { name: Opioid-related disorders }]
  specialties: [General practice, Anaesthesia, Emergency medicine]
  systems: [Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [cdc-opioids-2022/1, cdc-opioids-2022/2]
    enough: [cdc-opioids-2022/1, cdc-opioids-2022/2]
    stay: [cdc-opioids-2022/1, cdc-opioids-2022/2]
    benefit: [cdc-opioids-2022/1, cdc-opioids-2022/2]
    no: [cdc-opioids-2022/2]
    safe: [cdc-opioids-2022/8, cdc-opioids-2022/9, cdc-opioids-2022/10, cdc-opioids-2022/11]
    begin: [cdc-opioids-2022/3, cdc-opioids-2022/4]
    acute: [cdc-opioids-2022/6]
    short: [cdc-opioids-2022/6]
    review: [cdc-opioids-2022/7]
    oud: [cdc-opioids-2022/12]
    treat: [cdc-opioids-2022/12]
    still: [cdc-opioids-2022/5]
    taper: [cdc-opioids-2022/5]
    cont: [cdc-opioids-2022/5, cdc-opioids-2022/7]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Opioids for pain: starting and reviewing" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: "Brain", latin: "encephalon", select: ["ZA:collection:Brain"], view: side }
links:
  - { from: 'box:safe', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with pain: treatments without opioids first"]
  enough{"Enough relief?"}
  stay(["Continue without opioids"])
  benefit{"Expected benefit outweighs risk?"}
  no(["No opioid"])
  safe["Check risks, monitoring data, other sedatives; offer naloxone"]
  begin["Immediate release, lowest effective dose"]
  acute{"Acute pain?"}
  short(["No longer than the pain is expected to last"])
  review["Review within 1 to 4 weeks, then regularly"]
  oud{"Opioid use disorder?"}
  treat(["Offer evidence-based treatment, not detoxification alone"])
  still{"Benefit still outweighs risk?"}
  taper(["Taper gradually, never abruptly"])
  cont(["Continue and review"])
  start --> enough
  enough -->|"yes"| stay
  enough -->|"no"| benefit
  benefit -->|"no"| no
  benefit -->|"yes"| safe
  safe --> begin
  begin --> acute
  acute -->|"yes"| short
  acute -->|"no"| review
  review --> oud
  oud -->|"yes"| treat
  oud -->|"no"| still
  still -->|"no"| taper
  still -->|"yes"| cont
```
