---
title: "Juvenile idiopathic arthritis and specialist referral"
license: za-ndoh
diagram:
  summary: "Identify systemic features that change the urgency of referral and arrange early screening for eye inflammation."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Juvenile idiopathic arthritis" }, { name: "Uveitis" }]
  specialties: ["Paediatrics", "Rheumatology", "Ophthalmology"]
  systems: ["Musculoskeletal system", "Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    start: [za-paediatric-2026/jia-definition]
    other: [za-paediatric-2026/jia-definition]
    systemic: [za-paediatric-2026/jia-systemic]
    urgent: [za-paediatric-2026/jia-urgent]
    rapid: [za-paediatric-2026/jia-urgent]
    early: [za-paediatric-2026/jia-urgent]
    specialist: [za-paediatric-2026/jia-urgent]
    eyes: [za-paediatric-2026/jia-eyes]
    review: [za-paediatric-2026/jia-eyes]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Juvenile idiopathic arthritis and specialist referral" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: knee, label: "Knee joint", select: ["ZA:collection:Knee joint"], view: front }
      - { id: eyes, label: "Eyes", select: ["TA98GROUP:A15.2.01.001"], view: front }
links:
  - { from: 'box:start', to: knee, type: shown-on-body }
  - { from: 'box:eyes', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected juvenile idiopathic arthritis"]
  other["Exclude other causes including infection"]
  systemic{"Systemic pattern of fever, arthritis and other organ or skin signs?"}
  urgent{"Critical organ involvement or early macrophage activation syndrome?"}
  rapid["Refer urgently"]
  early["Involve rheumatology early"]
  specialist["Plan treatment with a specialist"]
  eyes["Early slit lamp screening for every child with the diagnosis"]
  review["Eye team determines follow-up"]
  start --> other
  other --> systemic
  systemic -->|Yes| urgent
  urgent -->|Yes| rapid
  urgent -->|No| early
  systemic -->|No| specialist
  start --> eyes
  eyes --> review
```

South African paediatric hospital guidance. Consider juvenile idiopathic arthritis when unexplained arthritis begins before age 16 and lasts at least six weeks. Assess other causes such as infection, malignancy and trauma. The duration criterion must never delay care for a critically ill child.
