---
title: "Suspected acute mastoiditis in a child"
license: za-ndoh
diagram:
  summary: "Recognise swelling behind the ear, assess possible spread to the brain and arrange urgent specialist care."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Acute mastoiditis" }]
  specialties: ["Paediatrics", "Otorhinolaryngology"]
  systems: ["Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    start: [za-paediatric-2026/mastoid-signs]
    recognise: [za-paediatric-2026/mastoid-signs]
    suspect: [za-paediatric-2026/mastoid-signs]
    brain: [za-paediatric-2026/mastoid-brain]
    signs: [za-paediatric-2026/mastoid-brain]
    scan: [za-paediatric-2026/mastoid-brain]
    antibiotic: [za-paediatric-2026/mastoid-referral]
    refer: [za-paediatric-2026/mastoid-referral]
    review: [za-paediatric-2026/mastoid-referral]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected acute mastoiditis in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: "Brain", select: ["ZA:collection:Brain"], view: front }
links:
  - { from: 'box:brain', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pain and tenderness or swelling behind the ear"]
  recognise["Look for a displaced outer ear, fever or ear discharge"]
  suspect["Suspected acute mastoiditis"]
  brain["Assess for spread inside the skull"]
  signs["Look for headache, neck stiffness, seizures or loss of consciousness"]
  scan["Brain CT to check for spread"]
  antibiotic["Start empiric antibiotics"]
  refer["Urgent ENT surgical referral"]
  review["Review response and culture results"]
  start --> recognise
  recognise --> suspect
  suspect --> brain
  brain --> signs
  signs --> scan
  suspect --> antibiotic
  antibiotic --> refer
  refer --> review
```

South African paediatric hospital guidance. Mastoiditis can follow an ear infection. The child may have fever, severe pain and hearing loss. Neurological symptoms increase concern about spread inside the skull. This chart does not cover antibiotic selection.
