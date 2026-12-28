---
title: 'Germ cell tumour in the chest or belly'
license: nci-text
diagram:
  summary: 'Often in young men, often curable.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Extragonadal germ cell tumor' }]
  specialties: [Oncology]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    mark: [nci-extragonadal/a]
    type: [nci-extragonadal/a]
    ben: [nci-extragonadal/b]
    sem: [nci-extragonadal/c]
    rad: [nci-extragonadal/c]
    chs: [nci-extragonadal/c]
    rest: [nci-extragonadal/d]
    non: [nci-extragonadal/e]
    res: [nci-extragonadal/e]
    back: [nci-extragonadal/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Germ cell tumour in the chest or belly' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tumour in the middle of the chest<br/>or at the back of the belly"] --> mark["AFP, beta-hCG, LDH; ultrasound of<br/>the testicles; biopsy"]
  mark --> type{"Which<br/>type?"}
  type -->|benign teratoma| ben["Surgery"]
  type -->|seminoma| sem{"Small, in<br/>one place?"}
  type -->|nonseminoma| non["Combined<br/>chemotherapy"]
  sem -->|yes| rad["Radiation"]
  sem -->|no| chs["Chemotherapy"]
  chs --> rest["Rest under 3 cm: watch;<br/>larger: surgery or watch"]
  non --> res["Surgery for<br/>what remains"]
  rest --> back["Returns: chemotherapy<br/>again, or a study"]
  res --> back
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Store sperm before chemotherapy. That and the ultrasound of the testicles are general knowledge. See [testicular cancer](../testicular-cancer/).
