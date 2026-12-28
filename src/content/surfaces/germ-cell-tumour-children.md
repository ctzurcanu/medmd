---
title: 'Germ cell tumour in children'
license: nci-text
diagram:
  summary: 'Lump at the tail bone, testicle, ovary or belly.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Germ cell tumor' }]
  specialties: [Oncology, Paediatrics]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    mark: [nci-gct-child/a]
    kind: [nci-gct-child/b, nci-gct-child/c, nci-gct-child/d]
    mat: [nci-gct-child/b]
    imm: [nci-gct-child/c]
    mal: [nci-gct-child/d, nci-gct-child/e]
    obs: [nci-gct-child/d]
    che: [nci-gct-child/e]
    fu: [nci-gct-child/f, nci-gct-child/a]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Germ cell tumour in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump at the lower back, painless lump<br/>in the testicle, or in the belly"] --> mark["AFP and beta-hCG,<br/>ultrasound or MRI"]
  mark --> kind{"After surgery:<br/>which type?"}
  kind -->|mature teratoma| mat["Only<br/>watching"]
  kind -->|immature teratoma| imm["Small child: watch;<br/>adolescent: chemotherapy possible"]
  kind -->|malignant| mal{"Only one place,<br/>all removed?"}
  mal -->|yes| obs["Often watching<br/>is enough"]
  mal -->|no| che["Chemotherapy, then surgery<br/>for what remains"]
  mat --> fu["Markers and examination,<br/>closely for 3 years"]
  imm --> fu
  obs --> fu
  che --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The parts on malignant tumours of the ovary and other places could not be read in full. AFP is naturally high in the first months of life (general knowledge).
