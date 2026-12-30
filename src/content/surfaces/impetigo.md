---
title: 'Localised or widespread impetigo'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How the extent of the rash and the presence of large blisters affect treatment for mild impetigo.'
  topic: 'Skin and allergy'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Impetigo' }]
  specialties: [Dermatology, General practice, Paediatrics]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [who-aware-2022/16-lesions]
    deep: [who-aware-2022/16-lesions, who-aware-2022/16-tests]
    other: [who-aware-2022/16-lesions, who-aware-2022/16-tests]
    mild: [who-aware-2022/16-tests]
    local: [who-aware-2022/16-local]
    topical: [who-aware-2022/16-local]
    oral: [who-aware-2022/16-systemic]
    review: [who-aware-2022/16-systemic]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Localised or widespread impetigo' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suspected impetigo<br/>Crusting sores or larger blisters"] --> deep{"Deep infection or<br/>systemic illness?"}
  deep -->|yes| other(["Assess beyond mild impetigo<br/>Consider ultrasound if<br/>an abscess is suspected"])
  deep -->|no| mild["Typical mild disease rarely<br/>needs tests or imaging"]
  mild --> local{"Localised, without<br/>large blisters?"}
  local -->|yes| topical["Prefer topical treatment<br/>where feasible"]
  local -->|no| oral["Oral antibiotics are generally<br/>adequate in mild disease"]
  topical --> review(["Reassess if spreading<br/>or failing to improve"])
  oral --> review
```

Non-bullous lesions can begin as small blisters that break and crust. Bullous impetigo produces larger blisters. Rapid spread despite oral treatment can require intravenous antibiotics. This guide excludes surgical wounds and diabetic foot infections.
