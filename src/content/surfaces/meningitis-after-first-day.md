---
title: "Meningitis: duration, contacts and aftercare"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How long antibiotics last, who around the patient is treated, and the follow-up."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Meningitis, bacterial" }, { name: Hearing loss }]
  specialties: [Infectious diseases, Neurology, Paediatrics, Public health]
  systems: [Nervous system, Sense organs]
  stages: [Treatment, Follow-up, Prevention]
  patients: [Adults, Children]
  boxes:
    start: none
    epi: [who-meningitis-2025/five, who-meningitis-2025/ten, who-meningitis-2025/stop]
    five: [who-meningitis-2025/five, who-meningitis-2025/steroid-epi]
    ten: [who-meningitis-2025/ten, who-meningitis-2025/steroid-epi]
    path: [who-meningitis-2025/stop]
    seven: [who-meningitis-2025/stop]
    bypath: none
    mening: [who-meningitis-2025/contacts]
    contacts: [who-meningitis-2025/contacts]
    seq: [who-meningitis-2025/sequelae]
    hear: [who-meningitis-2025/hearing]
    follow: [who-meningitis-2025/sequelae, who-meningitis-2025/hearing]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Meningitis: duration, contacts and aftercare" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: "Brain", latin: "encephalon", select: ["ZA:collection:Brain"], view: side }
      - { id: stapes, label: "Stirrup (middle ear)", latin: "stapes", select: ["ZA:Stapes.l"] }
links:
  - { from: 'box:seq', to: brain, type: shown-on-body }
  - { from: 'box:hear', to: stapes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Meningitis under treatment"]
  epi{"During an epidemic?"}
  five["Meningococcal: ceftriaxone for 5 days"]
  ten["Pneumococcal: ceftriaxone for 10 days"]
  path{"Pathogen found?"}
  seven["Recovered: stop after 7 days"]
  bypath["Treat by pathogen: not drawn yet"]
  mening{"Meningococcal?"}
  contacts["Close contacts: one dose of ceftriaxone or ciprofloxacin"]
  seq["Look for lasting damage before discharge"]
  hear["Hearing test before discharge or within 4 weeks"]
  follow(["Visit within 4 weeks; rehabilitation as soon as possible"])
  start --> epi
  epi -->|"meningococcal"| five
  epi -->|"pneumococcal"| ten
  epi -->|"no"| path
  path -->|"no"| seven
  path -->|"yes"| bypath
  five --> mening
  ten --> seq
  seven --> seq
  bypath --> mening
  mening -->|"yes"| contacts
  mening -->|"no"| seq
  contacts --> seq
  seq --> hear
  hear --> follow
```
