---
title: 'Bile duct cancer'
license: cc-by-nc-4.0
diagram:
  summary: 'From jaundice to surgery or chemotherapy.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cholangiocarcinoma' }]
  specialties: [Gastroenterology, Oncology, Surgery]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-cca-2023/ct, bsg-cca-2023/mdt]
    res: [bsg-cca-2023/res]
    dr: [bsg-cca-2023/dr]
    op: [bsg-cca-2023/res, bsg-cca-2023/neo]
    cap: [bsg-cca-2023/cap]
    tra: [bsg-cca-2023/tra]
    chemo: [bsg-cca-2023/adv]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bile duct cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
      - { id: gallbladder, label: Gallbladder, latin: 'vesica biliaris', select: ['ZA:Gallbladder'], around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
  - { from: 'box:dr', to: gallbladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Jaundice with a narrowed bile duct:<br/>CT, MRI, regional team"] --> res{"Can it be<br/>removed fully?"}
  res -->|yes| op["Surgery in a<br/>large centre"]
  op --> cap["Consider capecitabine<br/>for 24 weeks"]
  res -->|small, at the liver gate,<br/>with liver disease| tra["Transplant for some"]
  res -->|no| dr["Drain the bile<br/>by endoscopy"]
  dr --> chemo["Cisplatin and gemcitabine;<br/>gene tests"]
```

Point at a box to see the recommendation behind it.

Since this guideline immunotherapy is often added to the chemotherapy; that is general knowledge. Primary sclerosing cholangitis raises the risk.
