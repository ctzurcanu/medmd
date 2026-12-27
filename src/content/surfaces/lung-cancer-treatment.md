---
title: 'Non-small cell lung cancer: treatment by stage'
license: cc-by-4.0
diagram:
  summary: 'Surgery, chemoradiotherapy or medicines.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lung cancer' }]
  specialties: [Oncology, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    st: none
    fit: [seom-nsclc-2018/sur, seom-nsclc-2018/sub]
    op: [seom-nsclc-2018/sur, seom-nsclc-2018/sub]
    adj: [seom-nsclc-2018/adj]
    rt: [seom-nsclc-2018/sub]
    crt: [seom-nsclc-2018/crt]
    dur: [seom-nsclc-2018/dur]
    gene: [seom-nsclc-2018/gen]
    tar: [seom-nsclc-2018/gen]
    pem: [seom-nsclc-2018/pem]
    chemo: [seom-nsclc-2018/gen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Non-small cell lung cancer: treatment by stage' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Non-small cell lung cancer:<br/>staging"] --> st{"Stage?"}
  st -->|I–II| fit{"Fit for<br/>surgery?"}
  fit -->|yes| op["Remove the lobe; a smaller part<br/>with weak lungs"]
  fit -->|no| rt["Precise radiotherapy"]
  op -->|stage II or more| adj["4 cycles of<br/>chemotherapy"]
  st -->|III, cannot<br/>be removed| crt["Chemotherapy with<br/>radiotherapy"]
  crt --> dur["Durvalumab<br/>for 1 year"]
  st -->|IV| gene{"Gene change<br/>or PD-L1?"}
  gene -->|driver gene| tar["Targeted tablet"]
  gene -->|PD-L1 50% or more| pem["Pembrolizumab"]
  gene -->|neither| chemo["Chemotherapy with<br/>immunotherapy"]
```

Point at a box to see the recommendation behind it.

This guideline is from 2018 and treatment has moved on: more people now get immunotherapy or a targeted tablet before or after surgery. Radiotherapy instead of surgery and the last box are general knowledge.
