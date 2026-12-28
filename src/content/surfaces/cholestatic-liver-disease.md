---
title: 'Alkaline phosphatase high: bile duct disease'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Primary biliary and primary sclerosing cholangitis.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cholangitis, sclerosing' }, { name: 'Liver cirrhosis, biliary' }]
  specialties: [Hepatology, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [saslt-chol-2021/us]
    wide: [saslt-chol-2021/us]
    block: none
    ama: [saslt-chol-2021/ama]
    pbc: [saslt-chol-2021/udca, saslt-chol-2021/nos]
    mrcp: [saslt-chol-2021/mrcp]
    bead: [saslt-chol-2021/mrcp]
    psc: [saslt-chol-2021/high, saslt-chol-2021/col, saslt-chol-2021/gb]
    oth: none
    bad: [saslt-chol-2021/can, saslt-chol-2021/tx]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Alkaline phosphatase high: bile duct disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Itching, tired, alkaline phosphatase<br/>and GGT high: ultrasound"] --> wide{"Bile ducts<br/>wide?"}
  wide -->|yes| block["Stone or tumour:<br/>MRCP or ERCP soon"]
  wide -->|no| ama{"AMA<br/>antibodies?"}
  ama -->|yes| pbc["Primary biliary cholangitis:<br/>ursodeoxycholic acid for life"]
  ama -->|no| mrcp["MRCP"]
  mrcp --> bead{"Ducts narrow and<br/>wide like beads?"}
  bead -->|yes| psc["Sclerosing cholangitis: colonoscopy now and<br/>every 1–2 years; ultrasound yearly"]
  bead -->|no| oth["Medicines, IgG4,<br/>biopsy"]
  pbc --> bad["Jaundice, fever, sudden change: look for cancer<br/>or infection; ask about transplant"]
  psc --> bad
```

Point at a box to see the recommendation behind it.

The dose for primary biliary cholangitis (13–15 mg/kg a day), yearly ultrasound and the first colonoscopy for all are general knowledge.
