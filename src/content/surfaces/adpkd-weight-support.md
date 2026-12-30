---
title: "Weight and activity support in polycystic kidney disease"
license: cc-by-nc-4.0
diagram:
  summary: "Balance healthy weight goals with malnutrition risk in advanced kidney disease."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Autosomal dominant polycystic kidney disease"}]
  specialties: ["Nephrology", "Medical genetics"]
  systems: ["Urinary system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-adpkd/adpkd-weight-support-1"]
    n1: ["cari-adpkd/adpkd-weight-support-2"]
    n2: ["cari-adpkd/adpkd-weight-support-3"]
    n3: ["cari-adpkd/adpkd-weight-support-4"]
    n4: ["cari-adpkd/adpkd-weight-support-5"]
    n5: ["cari-adpkd/adpkd-weight-support-6"]
    n6: ["cari-adpkd/adpkd-weight-support-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Weight and activity support in polycystic kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review food intake, body weight<br/>and comorbidities"]
    n1{"Advanced kidney disease or<br/>concern about nutrition?"}
    n2["Prioritise a renal dietitian to<br/>avoid malnutrition during<br/>weight management"]
    n3["Choose a feasible physical<br/>activity plan including<br/>strength training"]
    n4{"Do comorbidities limit safe<br/>exercise?"}
    n5["Consider physiotherapy or<br/>exercise physiology input"]
    n6["Review goals and consider<br/>remote support if local<br/>services are limited"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from Abdy, St Pierre et al., Internal Medicine Journal, [Caring for Australians and New ZealandeRs with kidney Impairment guideline commentary on kidney disease: improving global outcomes 2025 guidelines for diagnosis and management of autosomal polycystic kidney disease](https://doi.org/10.1111/imj.70411), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
