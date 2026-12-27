---
title: "Acute sinusitis in adults: antibiotics or not"
license: cdc-public-domain
diagram:
  summary: "When a sinus infection is likely to be bacterial, and which antibiotic comes first."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Rhinosinusitis }]
  specialties: [General practice, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    bact: [cdc-outpatient-2024/sinus]
    viral: [cdc-outpatient-2024/sinus]
    wait: [cdc-outpatient-2024/sinus-treat]
    watch: [cdc-outpatient-2024/sinus-treat]
    better: [cdc-outpatient-2024/sinus-treat]
    done: [cdc-outpatient-2024/sinus-treat]
    allergy: [cdc-outpatient-2024/sinus-treat]
    amox: [cdc-outpatient-2024/sinus-treat]
    doxy: [cdc-outpatient-2024/sinus-treat]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute sinusitis in adults: antibiotics or not" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: frontal-sinus, label: "Frontal sinus", latin: "sinus frontalis", select: ["TA98BODY:A06.1.03.004"], view: front }
links:
  - { from: 'box:start', to: frontal-sinus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with blocked or runny nose and facial pain"]
  bact{"Severe over 3 days, longer than 10 days, or worse after improving?"}
  viral(["Probably viral: no antibiotic"])
  wait{"Uncomplicated, with reliable follow-up?"}
  watch["Watchful waiting"]
  better{"Better?"}
  done(["No antibiotic"])
  allergy{"Penicillin allergy?"}
  amox(["Amoxicillin or amoxicillin/clavulanate"])
  doxy(["Doxycycline, levofloxacin or moxifloxacin; no macrolide"])
  start --> bact
  bact -->|"no"| viral
  bact -->|"yes"| wait
  wait -->|"yes"| watch
  watch --> better
  better -->|"yes"| done
  better -->|"no"| allergy
  wait -->|"no"| allergy
  allergy -->|"no"| amox
  allergy -->|"yes"| doxy
```
