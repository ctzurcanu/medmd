---
title: 'Suspected bacterial endophthalmitis'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Emergency eye care and how possible spread through the bloodstream changes testing and treatment.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Endophthalmitis' }]
  specialties: [Ophthalmology, Emergency medicine, Infectious diseases]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [who-aware-2022/10-internal]
    urgent: [who-aware-2022/10-internal]
    local: [who-aware-2022/10-intravitreal, who-aware-2022/10-eye-tests]
    spread: [who-aware-2022/10-internal, who-aware-2022/10-eye-tests]
    blood: [who-aware-2022/10-eye-tests, who-aware-2022/10-systemic]
    systemic: [who-aware-2022/10-systemic]
    consider: [who-aware-2022/10-systemic]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected bacterial endophthalmitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
  - { from: 'box:urgent', to: eyes, type: shown-on-body }
  - { from: 'box:local', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspect infection inside the eye<br/>Pain, redness and blurred vision,<br/>often after surgery or injury"] --> urgent["Emergency ophthalmology<br/>assessment now"]
  urgent --> local["Specialist treatment includes<br/>eye fluid cultures and antibiotics<br/>into the vitreous"]
  urgent --> spread{"Suspect spread via<br/>the bloodstream?"}
  spread -->|yes| blood["Obtain blood cultures<br/>and susceptibility testing"]
  blood --> systemic(["Include systemic antibiotics<br/>in urgent treatment"])
  spread -->|no| consider(["Consider added systemic<br/>antibiotics with the specialist"])
```

Treat the eye emergency while assessing the source. An infection elsewhere, such as endocarditis or a liver abscess, can affect the eye before other symptoms appear. The benefit of additional systemic treatment is uncertain for infection introduced directly into the eye. This pathway addresses suspected bacterial disease.
