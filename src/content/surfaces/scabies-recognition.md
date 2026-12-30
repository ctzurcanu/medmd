---
title: "Recognising common and crusted scabies"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When a new rash suggests scabies, including presentations with little itching."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Scabies" }, { name: "Crusted scabies" }]
  specialties: ["Dermatology", "Infectious diseases"]
  systems: ["Skin"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Children"]
  boxes:
    crust: [who-skin-ntd-2026/crusted-scabies]
    severe: [who-skin-ntd-2026/crusted-scabies]
    itch: [who-skin-ntd-2026/common-scabies]
    sites: [who-skin-ntd-2026/common-scabies]
    typical: [who-skin-ntd-2026/check-scabies]
    support: [who-skin-ntd-2026/check-scabies]
    review: [who-skin-ntd-2026/specialist]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising common and crusted scabies" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:crust', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  crust{"Thick, scaly crusted plaques?"}
  severe["Consider crusted scabies even with little itch"]
  itch{"New widespread itch, worse at night?"}
  sites["Check finger webs, wrists and waist<br/>Ask about contacts"]
  typical{"Typical lesions and distribution?"}
  support["Clinical diagnosis often sufficient<br/>Dermoscopy or microscopy may help"]
  review["Review other causes and refer if uncertain"]
  crust -->|Yes| severe
  crust -->|No| itch
  itch -->|Yes| sites
  itch -->|No| review
  sites --> typical
  typical -->|Yes| support
  typical -->|No| review
```

Ask about similar symptoms in close contacts. Infants, older people and those with impaired immunity may also have lesions on the head, face, palms or soles. This chart covers recognition and confirmation.
