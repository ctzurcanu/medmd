---
title: 'Trigeminal neuralgia'
license: cc-by-4.0
diagram:
  summary: 'Electric shocks in the face.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Trigeminal neuralgia' }]
  specialties: [Neurology, Neurosurgery]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    odd: none
    oth: none
    cbz: [cn-tn-2022/cbz, cn-tn-2022/gene]
    good: [cn-tn-2022/cbz]
    on: none
    mri: [cn-tn-2022/mvd]
    fit: [cn-tn-2022/mvd]
    op: [cn-tn-2022/mvd]
    skin: [cn-tn-2022/rf, cn-tn-2022/bal, cn-tn-2022/chem]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Trigeminal neuralgia' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Seconds of electric pain in the cheek or jaw,<br/>set off by touch, chewing"] --> odd{"Numb, both sides, under 40,<br/>constant, or blisters?"}
  odd -->|yes| oth["MRI: multiple sclerosis, tumour;<br/>shingles, tooth"]
  odd -->|no| cbz["Carbamazepine, slowly up;<br/>gene test with Asian origin"]
  cbz --> good{"Free of pain,<br/>tolerated?"}
  good -->|yes| on["Go on; try lower<br/>after some months"]
  good -->|no| mri["Oxcarbazepine; MRI,<br/>neurosurgeon"]
  mri --> fit{"Vessel on the nerve and<br/>fit for surgery?"}
  fit -->|yes| op["Free the nerve from<br/>the vessel"]
  fit -->|no| skin["Heat or balloon through the skin:<br/>numbness can stay"]
```

Point at a box to see the recommendation behind it.

Signs, warning signs, blood tests (sodium, liver) and the times are general knowledge.
