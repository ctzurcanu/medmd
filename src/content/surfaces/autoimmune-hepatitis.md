---
title: 'Autoimmune hepatitis'
license: cc-by-nc-4.0
diagram:
  summary: 'Exclude, biopsy, then steroid with azathioprine.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Autoimmune hepatitis' }]
  specialties: [Hepatology, Gastroenterology]
  systems: [Digestive system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-aih-2025/ex]
    enc: [bsg-aih-2025/enc]
    lt: [bsg-aih-2025/enc]
    bx: [bsg-aih-2025/bx]
    tpmt: [bsg-aih-2025/tpmt]
    std: [bsg-aih-2025/tx, bsg-aih-2025/pred, bsg-aih-2025/aza, bsg-aih-2025/bud]
    mmf: [bsg-aih-2025/tpmt, bsg-aih-2025/pred]
    tap: [bsg-aih-2025/tap]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Autoimmune hepatitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:bx', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected: exclude viruses, drugs,<br/>biliary obstruction"] --> enc{"Acute with<br/>encephalopathy?"}
  enc -->|yes| lt["Acute liver failure: urgent<br/>transplant centre"]
  enc -->|no| bx["Liver biopsy before<br/>immunosuppression"]
  bx --> tpmt{"TPMT<br/>deficient?"}
  tpmt -->|no| std["Prednisolone 0.5 mg/kg (max. 40 mg)<br/>+ azathioprine 1 mg/kg"]
  tpmt -->|homozygous| mmf["Prednisolone +<br/>mycophenolate"]
  std --> tap["Prednisolone down to 5 to 10 mg<br/>over 1 to 3 months"]
  mmf --> tap
```

Point at a box to see the recommendation behind it.

Budesonide is an option without cirrhosis. Prednisolone alone is considered in decompensated cirrhosis, recent cancer or an uncertain diagnosis.
