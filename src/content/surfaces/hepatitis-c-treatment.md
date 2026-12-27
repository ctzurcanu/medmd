---
title: 'Treating hepatitis C'
license: cc-by-nc-3.0
diagram:
  summary: 'Confirm, then a simple 8 or 12 week course for most.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hepatitis C' }]
  specialties: [Hepatology, Gastroenterology, Infectious diseases]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [kasl-hcv-2025/dx]
    rna: [kasl-hcv-2025/dx]
    no: none
    simple: [kasl-hcv-2025/not]
    tx: [kasl-hcv-2025/simp, kasl-hcv-2025/all]
    spec: [kasl-hcv-2025/not]
    svr: [kasl-hcv-2025/svr]
    cure: [kasl-hcv-2025/hcc]
    fail: [kasl-hcv-2025/re]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating hepatitis C' }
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
  start["Hepatitis C antibody positive"] --> rna{"RNA<br/>positive?"}
  rna -->|no| no["No current infection"]
  rna -->|yes| simple{"Treated before, hepatitis B,<br/>eGFR below 30 or<br/>decompensated?"}
  simple -->|no| tx["Sofosbuvir/velpatasvir 12 weeks or<br/>glecaprevir/pibrentasvir<br/>8 weeks"]
  simple -->|yes| spec["Individual plan with<br/>a specialist"]
  tx --> svr{"RNA gone 12 weeks<br/>after treatment?"}
  spec --> svr
  svr -->|yes| cure["Cured; keep up cancer checks<br/>if cirrhosis or<br/>advanced fibrosis"]
  svr -->|no| fail["Second course for most: sofosbuvir/<br/>velpatasvir/voxilaprevir<br/>12 weeks"]
```

Point at a box to see the recommendation behind it.

For who should be tested, see [hepatitis C screening](../hepatitis-c-screening/).
