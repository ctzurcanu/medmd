---
title: "Preventive treatment for contacts of someone with leprosy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When a programme may offer single-dose rifampicin to an eligible contact."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Leprosy" }]
  specialties: ["Infectious diseases", "Public health"]
  systems: ["Skin", "Nervous system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    consent: [who-leprosy-2018/consent]
    private: [who-leprosy-2018/consent]
    capacity: [who-leprosy-2018/consent]
    age: [who-leprosy-2018/prevent]
    disease: [who-leprosy-2018/prevent]
    offer: [who-leprosy-2018/prevent]
    stop: [who-leprosy-2018/consent, who-leprosy-2018/prevent]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventive treatment for contacts of someone with leprosy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  consent{"Consent to disclose the diagnosis?"}
  private["Do not identify or screen contacts through disclosure"]
  capacity{"Can the programme manage contacts safely?"}
  age{"Contact aged two or older?"}
  disease{"Leprosy, TB disease and contraindications excluded?"}
  offer["Consider single-dose rifampicin"]
  stop["Do not offer prophylaxis through this pathway"]
  consent -->|No| private
  consent -->|Yes| capacity
  capacity -->|No| stop
  capacity -->|Yes| age
  age -->|No| stop
  age -->|Yes| disease
  disease -->|No| stop
  disease -->|Yes| offer
```

This is a programme decision for trained providers. Protect the privacy of the person with leprosy. Contact management, consent to disclosure and clinical screening are prerequisites.
