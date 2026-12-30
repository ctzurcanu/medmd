---
title: "Hepatitis B prevention after sexual exposure"
license: cdc-public-domain
diagram:
  summary: "How source infection status and vaccine records determine whether to offer vaccine and immune globulin."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Hepatitis B" }]
  specialties: ["Infectious diseases", "General practice"]
  systems: ["Digestive system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [cdc-hbv-2021/source]
    source: [cdc-hbv-2021/source]
    history: [cdc-hbv-2021/positive, cdc-hbv-2021/complete]
    both: [cdc-hbv-2021/positive]
    response: [cdc-hbv-2021/complete]
    none: [cdc-hbv-2021/complete]
    booster: [cdc-hbv-2021/complete]
    check: [cdc-hbv-2021/unknown]
    series: [cdc-hbv-2021/unknown]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis B prevention after sexual exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sexual exposure<br/>Review vaccine records promptly"]
  source{"Source HBsAg status?"}
  history{"Documented complete vaccine series?"}
  both["Give HBIG and start or complete vaccination"]
  response{"Documented protective response?"}
  none["No further prophylaxis"]
  booster["Offer one booster dose"]
  check{"Series complete?"}
  series["Start or complete vaccination"]
  start --> source
  source -->|Positive| history
  source -->|Unknown| check
  history -->|No| both
  history -->|Yes| response
  response -->|Yes| none
  response -->|No response test| booster
  check -->|Yes| none
  check -->|No| series
```

For nonoccupational sexual exposure. Act promptly, preferably within 24 hours. HBsAg means hepatitis B surface antigen. HBIG means hepatitis B immune globulin. These decisions assume no known prior infection. Documented vaccine nonresponse needs a separate assessment.
